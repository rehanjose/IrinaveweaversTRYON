import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  RotateCcw,
  RefreshCw,
  Camera,
  Eye,
  AlertCircle,
  Settings,
  QrCode,
  FlipHorizontal2,
} from 'lucide-react';
import { IrinavLogo, IrinavSymbol, KaraBorder } from './IrinavBrand';

export default function KioskResultScreen({
  personPhotoUrl,
  resultImageUrl,
  isGenerating,
  statusText,
  error,
  product,
  products,
  drapeStyle,
  mirroredDrape,
  onToggleMirrorDrape,
  onChangeDrapeStyle,
  onSelectAnotherProduct,
  onRegenerate,
  onRetakePhoto,
  onBackHome,
  onOpenApiKeyModal,
  onOpenBuyModal,
}) {
  const [showOriginal, setShowOriginal] = useState(false);
  const [railCategory, setRailCategory] = useState(product?.category || 'mundu');

  const railProducts = products.filter((p) => p.category === railCategory);
  const canMirror = product?.category === 'mundu' || product?.category === 'saree';

  const handleDownload = () => {
    if (!resultImageUrl) return;
    const a = document.createElement('a');
    a.href = resultImageUrl;
    a.download = `irinav-weavers-${(product?.name || 'tryon')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}.png`;
    a.click();
  };

  return (
    <div className="flex h-screen w-screen flex-col bg-[#FAF7F0] text-[#262624] overflow-hidden">
      {/* Clean Header */}
      <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#E5DEC9] px-10">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackHome}
            className="flex items-center gap-2 text-sm font-medium text-[#262624]/80 hover:text-[#75191A] transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Collection</span>
          </button>
          <span className="h-4 w-px bg-[#DFD7C1]" />
          <button
            onClick={onRetakePhoto}
            className="flex items-center gap-1.5 text-sm font-medium text-[#262624]/75 hover:text-[#75191A] transition cursor-pointer"
          >
            <Camera className="h-4 w-4" />
            <span>Retake photo</span>
          </button>
        </div>

        <IrinavLogo variant="maroon" size="sm" />

        <div className="flex items-center gap-2.5">
          {resultImageUrl && !isGenerating && (
            <>
              <button
                onClick={() => setShowOriginal((v) => !v)}
                className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition cursor-pointer ${
                  showOriginal
                    ? 'border-[#2A6964] bg-[#2A6964] text-[#F6EFDA]'
                    : 'border-[#DDD5C1] bg-white text-[#262624] hover:border-[#75191A] hover:text-[#75191A]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{showOriginal ? 'Original' : 'Compare'}</span>
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 rounded-full border border-[#DDD5C1] bg-white px-4 py-2 text-xs font-medium text-[#262624] hover:border-[#75191A] hover:text-[#75191A] transition cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Save</span>
              </button>

              <button
                onClick={onOpenBuyModal}
                className="flex items-center gap-2 rounded-full bg-[#75191A] px-5 py-2 text-xs font-medium text-[#F6EFDA] hover:bg-[#5E1314] transition cursor-pointer"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>Buy / Product details</span>
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 min-h-0 items-center justify-center gap-10 px-10 py-5">
        {/* Left: Active Product Info + Mirror Drape (Mundu/Saree only) + Buy CTA */}
        <div className="hidden lg:flex w-[300px] shrink-0 flex-col gap-4">
          <div className="rounded-xl border border-[#E7E0CE] bg-white p-5">
            {canMirror ? (
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => onToggleMirrorDrape(true)}
                className="flex h-44 w-full flex-col items-center justify-center rounded-lg bg-[#F6EFDA] p-3 transition hover:ring-1 hover:ring-[#75191A]/40 cursor-pointer disabled:opacity-60"
                title="Tap to mirror drape side"
              >
                <img
                  src={product?.frontUrl}
                  alt={product?.name}
                  className={`max-h-full max-w-full object-contain transition-transform duration-300 ${
                    mirroredDrape ? '-scale-x-100' : ''
                  }`}
                />
                <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#75191A]">
                  <FlipHorizontal2 className="h-3 w-3" />
                  <span>{mirroredDrape ? 'Mirrored side · Tap to flip' : 'Tap to mirror side'}</span>
                </span>
              </button>
            ) : (
              <div className="flex h-44 w-full items-center justify-center rounded-lg bg-[#F6EFDA] p-3">
                <img
                  src={product?.frontUrl}
                  alt={product?.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}

            <div className="mt-4 flex items-start justify-between gap-2">
              <h2 className="font-brand-sans text-base font-semibold text-[#262624] leading-snug">
                {product?.name}
              </h2>
              <span className="shrink-0 font-brand-sans text-base font-semibold text-[#75191A]">
                {product?.price}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#262624]/60">{product?.weave}</p>

            {product?.category === 'mundu' && (
              <div className="mt-4 border-t border-[#EAE3D2] pt-3">
                <span className="block text-xs font-medium text-[#262624]/70 mb-2">
                  Drape length
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'full', label: 'Full length' },
                    { id: 'folded', label: 'Half-folded' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      disabled={isGenerating}
                      onClick={() => onChangeDrapeStyle(opt.id, true)}
                      className={`rounded-lg border py-1.5 text-xs font-medium transition cursor-pointer ${
                        drapeStyle === opt.id
                          ? 'border-[#75191A] bg-[#75191A] text-[#F6EFDA]'
                          : 'border-[#DDD5C1] bg-[#FAF7F0] text-[#262624] hover:border-[#75191A]/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {resultImageUrl && !isGenerating && (
              <div className="mt-4 border-t border-[#EAE3D2] pt-4 flex flex-col gap-2">
                <button
                  onClick={onOpenBuyModal}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#75191A] py-2.5 text-xs font-medium text-[#F6EFDA] hover:bg-[#5E1314] transition cursor-pointer"
                >
                  <QrCode className="h-4 w-4" />
                  <span>Want to buy? View QR &amp; details</span>
                </button>
                <button
                  onClick={onRegenerate}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DDD5C1] py-2 text-xs font-medium text-[#262624]/75 hover:border-[#75191A] hover:text-[#75191A] transition cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Try another drape</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Center: Generated Photo Frame */}
        <div className="relative flex aspect-[3/4] h-full max-h-[520px] items-center justify-center overflow-hidden rounded-2xl border border-[#D8CEB8] bg-[#F6EFDA] shadow-xl">
          {isGenerating ? (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
              {personPhotoUrl && (
                <img
                  src={personPhotoUrl}
                  alt="Preparing try-on"
                  className="absolute inset-0 h-full w-full object-cover opacity-20 blur-sm"
                />
              )}
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#75191A]/20 bg-[#FAF7F0]">
                  <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#75191A] animate-spin" />
                  <IrinavSymbol variant="maroon" className="h-5 w-auto" />
                </div>
                <h3 className="mt-5 font-brand-serif text-2xl text-[#75191A]">
                  Draping your weave
                </h3>
                <p className="mt-2 max-w-xs text-xs text-[#262624]/70 leading-relaxed">
                  {statusText || 'Preparing your preview with natural lighting and drape...'}
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="flex w-full flex-col items-center justify-center p-6 text-center overflow-y-auto">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#75191A]/10 text-[#75191A] mb-4">
                <AlertCircle className="h-6 w-6" />
              </div>
              <h3 className="font-brand-serif text-2xl text-[#75191A]">
                {error === 'MISSING_API_KEY' ? 'API key needed' : 'Could not create preview'}
              </h3>
              <p className="mt-2 w-full break-words text-xs leading-relaxed text-[#262624]/70">
                {error === 'MISSING_API_KEY'
                  ? 'Connect your Gemini API key in settings to preview weaves.'
                  : error}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={onOpenApiKeyModal}
                  className="flex items-center gap-2 rounded-full bg-[#75191A] px-5 py-2.5 text-xs font-medium text-[#F6EFDA] hover:bg-[#5E1314] transition cursor-pointer"
                >
                  <Settings className="h-3.5 w-3.5" />
                  <span>API Settings</span>
                </button>
                {error !== 'MISSING_API_KEY' && (
                  <button
                    onClick={onRegenerate}
                    className="flex items-center gap-1.5 rounded-full border border-[#DDD5C1] bg-white px-5 py-2.5 text-xs font-medium text-[#262624] hover:border-[#75191A] transition cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Try again</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              <img
                src={showOriginal ? personPhotoUrl : resultImageUrl}
                alt={showOriginal ? 'Original photo' : product?.name}
                className="h-full w-full object-cover"
              />
              {/* Official Full-Opacity Corner Symbol (Brand Guidelines Page 16) */}
              {!showOriginal && (
                <div className="pointer-events-none absolute bottom-4 right-4">
                  <IrinavSymbol variant="cream" className="h-5 w-auto" />
                </div>
              )}
              {showOriginal && (
                <div className="absolute left-4 top-4 rounded-full bg-[#262624]/75 px-3 py-1 text-[11px] font-medium text-[#F6EFDA]">
                  Original photo
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Bottom 1-Tap Weave Switcher + Official Kara Border */}
      <footer className="shrink-0 border-t border-[#E5DEC9] bg-[#FAF7F0]">
        <div className="flex flex-col items-center gap-2.5 px-10 py-3">
          <div className="flex items-center gap-1.5">
            {[
              { id: 'mundu', label: 'Kerala Mundu' },
              { id: 'saree', label: 'Handloom Sarees' },
              { id: 'shirt', label: 'Handloom Shirts' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRailCategory(tab.id)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition cursor-pointer ${
                  railCategory === tab.id
                    ? 'bg-[#75191A] text-[#F6EFDA]'
                    : 'text-[#262624]/70 hover:bg-[#F6EFDA] hover:text-[#75191A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto max-w-full pb-0.5">
            {railProducts.map((item) => {
              const isActive = item.id === product?.id;
              return (
                <button
                  key={item.id}
                  disabled={isGenerating}
                  onClick={() => onSelectAnotherProduct(item)}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-1.5 shrink-0 transition cursor-pointer disabled:opacity-50 ${
                    isActive
                      ? 'border-[#75191A] bg-[#F6EFDA]'
                      : 'border-[#E5DEC9] bg-white hover:border-[#75191A]/45'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded bg-[#F6EFDA] p-1">
                    <img
                      src={item.frontUrl}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="text-left pr-1">
                    <p className="text-xs font-medium text-[#262624] max-w-[140px] truncate">
                      {item.name}
                    </p>
                    <p className="text-xs font-semibold text-[#75191A]">{item.price}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <KaraBorder variant="light" />
      </footer>
    </div>
  );
}
