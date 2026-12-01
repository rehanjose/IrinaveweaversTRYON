import React, { useEffect, useState, useCallback, useRef } from 'react';
import { getInitialProducts, loadCutoutProducts } from './data/products';
import { instantLightBgCutout } from './utils/lightCutout';
import { generateVirtualTryOn, getSavedApiKey, isHostedProduction } from './utils/geminiTryOn';
import KioskHomeScreen from './components/KioskHomeScreen';
import KioskCaptureScreen from './components/KioskCaptureScreen';
import KioskResultScreen from './components/KioskResultScreen';
import CameraPermissionModal from './components/CameraPermissionModal';
import ApiKeyModal from './components/ApiKeyModal';
import BuyProductModal from './components/BuyProductModal';

export default function App() {
  // Screens: 'home' | 'capture' | 'result'
  const [screen, setScreen] = useState('home');

  // Irinav Weavers Handloom Catalog (Mundu, Sarees, Shirts)
  const [products, setProducts] = useState(() => getInitialProducts());
  const [activeProductId, setActiveProductId] = useState(() => getInitialProducts()[0].id);
  const [drapeStyle, setDrapeStyle] = useState('full'); // 'full' | 'folded' (for Mundu)
  const [mirroredDrape, setMirroredDrape] = useState(false); // Cultural side-mirror for Mundu & Sarees only

  // Modals
  const [hasApiKey, setHasApiKey] = useState(() => Boolean(getSavedApiKey()) || isHostedProduction());
  const [apiKeyModalOpen, setApiKeyModalOpen] = useState(false);
  const [buyModalOpen, setBuyModalOpen] = useState(false);

  // Camera Permission & Stream
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraModalOpen, setCameraModalOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [isRequestingCamera, setIsRequestingCamera] = useState(false);
  const pendingCaptureRef = useRef(false);

  // Captured Photo & Generated Preview
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState(null);
  const [resultImageUrl, setResultImageUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStatusText, setGenStatusText] = useState('');
  const [genError, setGenError] = useState('');

  // Cache generated images per product + style + mirror side
  const resultCacheRef = useRef({});
  const activeProduct = products.find((p) => p.id === activeProductId) || products[0];

  useEffect(() => {
    loadCutoutProducts()
      .then((cleanProducts) => {
        setProducts((prev) => {
          const customOnes = prev.filter((p) => p.isCustom);
          return [...customOnes, ...cleanProducts];
        });
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [cameraStream]);

  const runTryOnGeneration = useCallback(
    async (photoUrl, product, style = 'full', mirrored = false, forceRefresh = false) => {
      if (!photoUrl || !product) return;

      const allowMirror = product.category === 'mundu' || product.category === 'saree';
      const effectiveMirror = allowMirror && mirrored;
      const cacheKey = `${product.id}::${product.category === 'mundu' ? style : 'std'}::${
        effectiveMirror ? 'mir' : 'norm'
      }`;

      if (!forceRefresh && resultCacheRef.current[cacheKey]) {
        setResultImageUrl(resultCacheRef.current[cacheKey]);
        setGenError('');
        setIsGenerating(false);
        return;
      }

      setScreen('result');
      setIsGenerating(true);
      setGenError('');
      setGenStatusText(`Preparing ${product.name}...`);

      try {
        const res = await generateVirtualTryOn({
          personDataUrl: photoUrl,
          product,
          drapeStyle: style,
          mirrored: effectiveMirror,
          onStatus: (text) => setGenStatusText(text),
        });
        resultCacheRef.current[cacheKey] = res.imageUrl;
        setResultImageUrl(res.imageUrl);
      } catch (err) {
        console.error('Virtual Try-On error:', err);
        setGenError(err?.message || 'Failed to generate virtual try-on.');
      } finally {
        setIsGenerating(false);
      }
    },
    []
  );

  const launchCaptureForProduct = useCallback(
    (product) => {
      setActiveProductId(product.id);
      setDrapeStyle(product.defaultFit === 'folded' ? 'folded' : 'full');
      setMirroredDrape(false);

      if (cameraStream && cameraStream.active) {
        setScreen('capture');
        return;
      }
      pendingCaptureRef.current = true;
      setCameraError('');
      setCameraModalOpen(true);
    },
    [cameraStream]
  );

  const handleAllowCamera = async () => {
    setIsRequestingCamera(true);
    setCameraError('');
    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 },
            facingMode: 'user',
          },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });
      }
      setCameraStream(stream);
      setCameraModalOpen(false);
      if (pendingCaptureRef.current) {
        pendingCaptureRef.current = false;
        setScreen('capture');
      }
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraError('Camera access was denied or no camera was detected. You can upload a photo instead.');
    } finally {
      setIsRequestingCamera(false);
    }
  };

  const handleConfirmPhoto = useCallback(
    (photoDataUrl) => {
      resultCacheRef.current = {};
      setCapturedPhotoUrl(photoDataUrl);
      runTryOnGeneration(photoDataUrl, activeProduct, drapeStyle, mirroredDrape, true);
    },
    [activeProduct, drapeStyle, mirroredDrape, runTryOnGeneration]
  );

  const handleSelectAnotherProduct = useCallback(
    (nextProduct) => {
      const nextStyle = nextProduct.defaultFit === 'folded' ? 'folded' : 'full';
      setActiveProductId(nextProduct.id);
      setDrapeStyle(nextStyle);
      setMirroredDrape(false);
      runTryOnGeneration(capturedPhotoUrl, nextProduct, nextStyle, false, false);
    },
    [capturedPhotoUrl, runTryOnGeneration]
  );

  const handleChangeDrapeStyle = useCallback(
    (nextStyle, triggerRegen = false) => {
      setDrapeStyle(nextStyle);
      if (triggerRegen && capturedPhotoUrl && activeProduct) {
        runTryOnGeneration(capturedPhotoUrl, activeProduct, nextStyle, mirroredDrape, false);
      }
    },
    [capturedPhotoUrl, activeProduct, mirroredDrape, runTryOnGeneration]
  );

  const handleToggleMirrorDrape = useCallback(
    (triggerRegen = false) => {
      setMirroredDrape((prev) => {
        const next = !prev;
        if (triggerRegen && capturedPhotoUrl && activeProduct) {
          runTryOnGeneration(capturedPhotoUrl, activeProduct, drapeStyle, next, false);
        }
        return next;
      });
    },
    [capturedPhotoUrl, activeProduct, drapeStyle, runTryOnGeneration]
  );

  const handleAddCustomProduct = useCallback(
    async (file, category, name) => {
      const objUrl = URL.createObjectURL(file);
      let frontUrl = objUrl;
      try {
        frontUrl = await instantLightBgCutout(objUrl);
      } catch {
        // fallback to original
      } finally {
        URL.revokeObjectURL(objUrl);
      }

      const newProduct = {
        id: `custom-${Date.now()}`,
        category,
        name:
          name ||
          (category === 'mundu'
            ? 'Custom Kerala Mundu'
            : category === 'saree'
            ? 'Custom Handloom Saree'
            : 'Custom Handloom Shirt'),
        weave: 'Irinav Custom Sample · Handloom Cotton',
        price: 'Exhibition Sample',
        loomHours: 'Handwoven in Irinave',
        defaultFit: category === 'mundu' ? 'full' : category === 'saree' ? 'classic' : 'regular',
        frontUrl,
        isCustom: true,
      };

      setProducts((prev) => [newProduct, ...prev]);
      launchCaptureForProduct(newProduct);
    },
    [launchCaptureForProduct]
  );

  return (
    <>
      {screen === 'home' && (
        <KioskHomeScreen
          hasApiKey={hasApiKey}
          products={products}
          onSelectProduct={launchCaptureForProduct}
          onAddCustomProduct={handleAddCustomProduct}
          onOpenApiKeyModal={() => setApiKeyModalOpen(true)}
        />
      )}

      {screen === 'capture' && (
        <KioskCaptureScreen
          stream={cameraStream}
          product={activeProduct}
          drapeStyle={drapeStyle}
          mirroredDrape={mirroredDrape}
          onToggleMirrorDrape={() => handleToggleMirrorDrape(false)}
          onChangeDrapeStyle={(s) => handleChangeDrapeStyle(s, false)}
          onBackHome={() => setScreen('home')}
          onConfirmPhoto={handleConfirmPhoto}
          onOpenBuyModal={() => setBuyModalOpen(true)}
        />
      )}

      {screen === 'result' && (
        <KioskResultScreen
          personPhotoUrl={capturedPhotoUrl}
          resultImageUrl={resultImageUrl}
          isGenerating={isGenerating}
          statusText={genStatusText}
          error={genError}
          product={activeProduct}
          products={products}
          drapeStyle={drapeStyle}
          mirroredDrape={mirroredDrape}
          onToggleMirrorDrape={(regen) => handleToggleMirrorDrape(regen)}
          onChangeDrapeStyle={handleChangeDrapeStyle}
          onSelectAnotherProduct={handleSelectAnotherProduct}
          onRegenerate={() =>
            runTryOnGeneration(capturedPhotoUrl, activeProduct, drapeStyle, mirroredDrape, true)
          }
          onRetakePhoto={() => setScreen('capture')}
          onBackHome={() => setScreen('home')}
          onOpenApiKeyModal={() => setApiKeyModalOpen(true)}
          onOpenBuyModal={() => setBuyModalOpen(true)}
        />
      )}

      <CameraPermissionModal
        isOpen={cameraModalOpen}
        error={cameraError}
        isRequesting={isRequestingCamera}
        onAllow={handleAllowCamera}
        onCancel={() => {
          setCameraModalOpen(false);
          if (pendingCaptureRef.current) {
            pendingCaptureRef.current = false;
            setScreen('capture');
          }
        }}
      />

      <ApiKeyModal
        isOpen={apiKeyModalOpen}
        onClose={() => setApiKeyModalOpen(false)}
        onSaved={(savedKey) => {
          setHasApiKey(Boolean(savedKey));
          if (savedKey && screen === 'result' && genError === 'MISSING_API_KEY' && capturedPhotoUrl) {
            runTryOnGeneration(capturedPhotoUrl, activeProduct, drapeStyle, mirroredDrape, true);
          }
        }}
      />

      <BuyProductModal
        isOpen={buyModalOpen}
        product={activeProduct}
        onClose={() => setBuyModalOpen(false)}
      />
    </>
  );
}
