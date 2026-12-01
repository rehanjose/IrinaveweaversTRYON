import React from 'react';
import { Camera, X } from 'lucide-react';
import { IrinavLogo, KaraBorder } from './IrinavBrand';

export default function CameraPermissionModal({
  isOpen,
  error,
  isRequesting,
  onAllow,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#262624]/60 backdrop-blur-[2px] p-6">
      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] text-[#262624] shadow-2xl">
        <div className="p-7">
          <button
            onClick={onCancel}
            className="absolute right-4 top-4 rounded-full p-2 text-[#262624]/60 hover:bg-[#F6EFDA] transition cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="mb-5">
            <IrinavLogo variant="maroon" size="sm" />
          </div>

          <h2 className="font-brand-serif text-3xl text-[#75191A]">
            Allow camera access
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#262624]/75">
            We use the kiosk camera to take a single photo so you can preview how this handloom
            piece drapes on you. Your photo is not saved.
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              onClick={onCancel}
              className="rounded-lg border border-[#DDD5C1] bg-white px-4 py-2.5 text-xs font-medium text-[#262624] hover:border-[#75191A] transition cursor-pointer"
            >
              Upload instead
            </button>
            <button
              onClick={onAllow}
              disabled={isRequesting}
              className="flex items-center gap-2 rounded-lg bg-[#75191A] px-5 py-2.5 text-xs font-medium text-[#F6EFDA] hover:bg-[#5E1314] disabled:opacity-60 transition cursor-pointer"
            >
              <Camera className="h-4 w-4" />
              <span>{isRequesting ? 'Starting camera...' : 'Open camera'}</span>
            </button>
          </div>
        </div>
        <KaraBorder variant="light" />
      </div>
    </div>
  );
}
