import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Timer,
  Upload,
  RotateCcw,
  FlipHorizontal2,
  QrCode,
} from 'lucide-react';
import { IrinavLogo, KaraBorder } from './IrinavBrand';

const FRAMING_HINTS = {
  mundu: {
    distance: 'Stand 5–6 feet back',
    detail: 'Keep your waist and legs clearly visible so the mundu drapes to the right length.',
  },
  saree: {
    distance: 'Stand 5–6 feet back',
    detail: 'Keep your full frame from head to ankles visible for a natural saree drape.',
  },
  shirt: {
    distance: 'Stand 3–4 feet back',
    detail: 'Keep your shoulders, arms, and waist centered inside the frame.',
  },
};

export default function KioskCaptureScreen({
  stream,
  product,
  drapeStyle,
  mirroredDrape,
  onToggleMirrorDrape,
  onChangeDrapeStyle,
  onBackHome,
  onConfirmPhoto,
  onOpenBuyModal,
}) {
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const [capturedUrl, setCapturedUrl] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [flash, setFlash] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(5);
  const countdownRef = useRef(null);

  const canMirror = product?.category === 'mundu' || product?.category === 'saree';

  useEffect(() => {
    const video = videoRef.current;
    if (video && stream && !capturedUrl) {
      video.srcObject = stream;
      video.play().catch(() => {});
    }
  }, [stream, capturedUrl]);

  useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);

  const captureFromVideo = () => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return;

    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 720;

    const targetAspect = 3 / 4;
    let sx = 0, sy = 0, sw = vw, sh = vh;
    if (vw / vh > targetAspect) {
      sw = Math.round(vh * targetAspect);
      sx = Math.round((vw - sw) / 2);
    } else {
      sh = Math.round(vw / targetAspect);
      sy = Math.round((vh - sh) / 2);
    }

    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 1280;
    const ctx = canvas.getContext('2d');

    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

    setFlash(true);
    setTimeout(() => setFlash(false), 160);
    setCapturedUrl(canvas.toDataURL('image/jpeg', 0.94));
  };

  const startTimedCapture = () => {
    if (countdown !== null) return;
    if (timerSeconds === 0) {
      captureFromVideo();
      return;
    }
    let remaining = timerSeconds;
    setCountdown(remaining);
    countdownRef.current = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(countdownRef.current);
        countdownRef.current = null;
        setCountdown(null);
        captureFromVideo();
      } else {
        setCountdown(remaining);
      }
    }, 1000);
  };

  const cancelCountdown = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setCountdown(null);
  };

  const handleUploadPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) setCapturedUrl(ev.target.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const hint = FRAMING_HINTS[product?.category] || FRAMING_HINTS.shirt;

  return (
    <div className="flex h-screen w-screen flex-col bg-[#FAF7F0] text-[#262624] overflow-hidden">
      {/* Editorial Top Bar */}
      <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#E5DEC9] px-10">
        <button
          onClick={() => {
            cancelCountdown();
            onBackHome();
          }}
          className="flex items-center gap-2 text-sm font-medium text-[#262624]/80 hover:text-[#75191A] transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to collection</span>
        </button>

        <IrinavLogo variant="maroon" size="sm" />

        <span className="text-xs text-[#262624]/55">Step 2 of 3 · Take your photo</span>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 min-h-0 items-center justify-center gap-10 px-10 py-6">
        {/* Left: Selected Garment Card + Cultural Mirror Toggle (Mundu & Saree only) */}
        <div className="flex w-[320px] shrink-0 flex-col gap-4">
          <div className="rounded-xl border border-[#E7E0CE] bg-white p-5">
            {canMirror ? (
              <button
                type="button"
                onClick={onToggleMirrorDrape}
                className="group relative flex h-56 w-full flex-col items-center justify-center rounded-lg bg-[#F6EFDA] p-4 transition hover:ring-1 hover:ring-[#75191A]/40 cursor-pointer"
                title="Tap to mirror drape direction"
              >
                <img
                  src={product?.frontUrl}
                  alt={product?.name}
                  className={`max-h-full max-w-full object-contain transition-transform duration-300 ${
                    mirroredDrape ? '-scale-x-100' : ''
                  }`}
                />
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#75191A] shadow-2xs">
                  <FlipHorizontal2 className="h-3 w-3" />
                  <span>{mirroredDrape ? 'Drape mirrored · Tap to reset' : 'Tap garment to mirror side'}</span>
                </span>
              </button>
            ) : (
              <div className="flex h-56 w-full items-center justify-center rounded-lg bg-[#F6EFDA] p-4">
                <img
                  src={product?.frontUrl}
                  alt={product?.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}

            <div className="mt-4 flex items-start justify-between gap-3">
              <h2 className="font-brand-sans text-base font-semibold text-[#262624] leading-snug">
                {product?.name}
              </h2>
              <span className="shrink-0 font-brand-sans text-base font-semibold text-[#75191A]">
                {product?.price}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#262624]/60">{product?.weave}</p>

            {/* Mundu Full vs Half-Folded Option */}
            {product?.category === 'mundu' && (
              <div className="mt-4 border-t border-[#EAE3D2] pt-3.5">
                <span className="block text-xs font-medium text-[#262624]/70 mb-2">
                  Drape length
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'full', label: 'Full length' },
                    { id: 'folded', label: 'Half-folded' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => onChangeDrapeStyle(opt.id)}
                      className={`rounded-lg border py-2 text-xs font-medium transition cursor-pointer ${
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

            <button
              type="button"
              onClick={onOpenBuyModal}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#DDD5C1] bg-[#FAF7F0] py-2.5 text-xs font-medium text-[#75191A] hover:border-[#75191A] hover:bg-[#F6EFDA] transition cursor-pointer"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Product details &amp; QR</span>
            </button>
          </div>

          <div className="rounded-xl border border-[#E7E0CE] bg-[#F6EFDA] px-5 py-4">
            <p className="text-xs font-semibold text-[#75191A]">{hint.distance}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#262624]/75">{hint.detail}</p>
          </div>
        </div>

        {/* Right: Portrait Camera Viewport */}
        <div className="flex flex-col items-center justify-center h-full max-h-[calc(100vh-140px)]">
          <div className="relative aspect-[3/4] h-full max-h-[590px] overflow-hidden rounded-2xl border border-[#D8CEB8] bg-[#262624] shadow-xl">
            {!capturedUrl ? (
              <>
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="h-full w-full object-cover -scale-x-100"
                />

                {/* Minimal framing guide */}
                <div className="pointer-events-none absolute inset-5 rounded-xl border border-dashed border-[#F6EFDA]/55">
                  <div className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-[#262624]/70 px-3.5 py-1 text-[11px] font-medium text-[#F6EFDA]">
                    {hint.distance}
                  </div>
                </div>

                {countdown !== null && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#262624]/45">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#F6EFDA] bg-[#75191A] font-brand-serif text-6xl text-[#F6EFDA] shadow-xl">
                      {countdown}
                    </div>
                    <p className="mt-4 rounded-full bg-[#262624]/75 px-4 py-1.5 text-xs font-medium text-[#F6EFDA]">
                      Step back and stand naturally
                    </p>
                  </div>
                )}
              </>
            ) : (
              <img
                src={capturedUrl}
                alt="Your captured photo"
                className="h-full w-full object-cover"
              />
            )}

            {flash && <div className="pointer-events-none absolute inset-0 z-30 bg-white/85" />}
          </div>

          {/* Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {!capturedUrl ? (
              <>
                <div className="flex items-center rounded-full border border-[#DDD5C1] bg-white p-1">
                  {[
                    { sec: 5, label: '5s' },
                    { sec: 3, label: '3s' },
                    { sec: 0, label: 'Now' },
                  ].map((t) => (
                    <button
                      key={t.sec}
                      onClick={() => setTimerSeconds(t.sec)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                        timerSeconds === t.sec
                          ? 'bg-[#75191A] text-[#F6EFDA]'
                          : 'text-[#262624]/70 hover:text-[#75191A]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {countdown === null ? (
                  <button
                    onClick={startTimedCapture}
                    className="flex items-center gap-2 rounded-full bg-[#75191A] px-7 py-3 text-sm font-medium text-[#F6EFDA] shadow-sm hover:bg-[#5E1314] transition cursor-pointer"
                  >
                    {timerSeconds > 0 ? (
                      <Timer className="h-4 w-4" />
                    ) : (
                      <Camera className="h-4 w-4" />
                    )}
                    <span>
                      {timerSeconds > 0 ? `Take photo (${timerSeconds}s)` : 'Take photo'}
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={cancelCountdown}
                    className="rounded-full border border-[#75191A] bg-white px-6 py-3 text-sm font-medium text-[#75191A] hover:bg-[#F6EFDA] transition cursor-pointer"
                  >
                    Cancel timer
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadPhoto}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 rounded-full border border-[#DDD5C1] bg-white px-4 py-3 text-xs font-medium text-[#262624] hover:border-[#75191A] hover:text-[#75191A] transition cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  <span>Upload photo</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setCapturedUrl(null)}
                  className="flex items-center gap-2 rounded-full border border-[#DDD5C1] bg-white px-5 py-3 text-sm font-medium text-[#262624] hover:border-[#75191A] hover:text-[#75191A] transition cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Retake</span>
                </button>
                <button
                  onClick={() => onConfirmPhoto(capturedUrl)}
                  className="rounded-full bg-[#75191A] px-8 py-3 text-sm font-medium text-[#F6EFDA] shadow-sm hover:bg-[#5E1314] transition cursor-pointer"
                >
                  See how it looks on me
                </button>
              </>
            )}
          </div>
        </div>
      </main>

      <KaraBorder variant="light" />
    </div>
  );
}
