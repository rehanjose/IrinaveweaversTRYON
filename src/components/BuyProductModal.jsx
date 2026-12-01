import React from 'react';
import { X, MapPin, Phone } from 'lucide-react';
import { IrinavLogo, KaraBorder } from './IrinavBrand';

/**
 * Dummy QR Code SVG placeholder (clean, scannable-looking editorial QR graphic).
 * Replace with your real QR image by setting `product.qrUrl` in `src/data/products.js`
 * or dropping `public/qr-website.png`.
 */
function DummyQrSvg() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-40 w-40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Product QR Code Placeholder"
    >
      <rect width="120" height="120" rx="6" fill="#FFFFFF" />
      {/* Top-left finder */}
      <rect x="10" y="10" width="28" height="28" stroke="#262624" strokeWidth="4" />
      <rect x="18" y="18" width="12" height="12" fill="#75191A" />
      {/* Top-right finder */}
      <rect x="82" y="10" width="28" height="28" stroke="#262624" strokeWidth="4" />
      <rect x="90" y="18" width="12" height="12" fill="#75191A" />
      {/* Bottom-left finder */}
      <rect x="10" y="82" width="28" height="28" stroke="#262624" strokeWidth="4" />
      <rect x="18" y="90" width="12" height="12" fill="#75191A" />
      {/* Data modules */}
      <rect x="48" y="12" width="6" height="6" fill="#262624" />
      <rect x="60" y="12" width="6" height="6" fill="#262624" />
      <rect x="48" y="24" width="12" height="6" fill="#262624" />
      <rect x="66" y="24" width="6" height="12" fill="#262624" />
      <rect x="12" y="48" width="12" height="6" fill="#262624" />
      <rect x="30" y="48" width="6" height="18" fill="#262624" />
      <rect x="12" y="60" width="6" height="12" fill="#262624" />
      <rect x="24" y="66" width="12" height="6" fill="#262624" />
      <rect x="48" y="48" width="24" height="24" rx="4" fill="#F6EFDA" stroke="#75191A" strokeWidth="2" />
      <circle cx="56" cy="57" r="3" fill="#75191A" />
      <path d="M55 64C58 64 62 66 65 62" stroke="#75191A" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="82" y="48" width="6" height="12" fill="#262624" />
      <rect x="94" y="48" width="14" height="6" fill="#262624" />
      <rect x="82" y="66" width="18" height="6" fill="#262624" />
      <rect x="102" y="60" width="6" height="18" fill="#262624" />
      <rect x="48" y="82" width="6" height="14" fill="#262624" />
      <rect x="60" y="82" width="12" height="6" fill="#262624" />
      <rect x="60" y="96" width="6" height="12" fill="#262624" />
      <rect x="72" y="90" width="14" height="6" fill="#262624" />
      <rect x="78" y="102" width="12" height="6" fill="#262624" />
      <rect x="96" y="84" width="12" height="12" fill="#262624" />
      <rect x="98" y="102" width="10" height="6" fill="#75191A" />
    </svg>
  );
}

export default function BuyProductModal({ isOpen, product, onClose }) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#262624]/60 backdrop-blur-[2px] p-6">
      <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] text-[#262624] shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#262624]/60 hover:bg-[#F6EFDA] hover:text-[#75191A] transition cursor-pointer"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-7">
          <div className="mb-5">
            <IrinavLogo variant="maroon" size="sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            {/* Left: Product Summary */}
            <div className="sm:col-span-7 space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#F6EFDA] p-2 border border-[#E7E0CE]">
                  <img
                    src={product.frontUrl}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-brand-serif text-2xl text-[#75191A] leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-[#262624]">{product.price}</p>
                </div>
              </div>

              <div className="border-t border-[#E5DEC9] pt-3 space-y-1.5 text-xs text-[#262624]/75">
                <p>
                  <span className="font-medium text-[#262624]">Weave:</span> {product.weave}
                </p>
                <p>
                  <span className="font-medium text-[#262624]">Craft:</span> {product.loomHours}
                </p>
                <p>
                  <span className="font-medium text-[#262624]">Care:</span> Gentle hand wash · Dry
                  in shade
                </p>
              </div>

              <div className="border-t border-[#E5DEC9] pt-3 space-y-1 text-[11px] text-[#262624]/60">
                <p className="flex items-start gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#75191A]" />
                  <span>Irinave – Pappinisseri Bypass Rd, Irinave, Kannapuram, Kerala 670301</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#75191A]" />
                  <span>0497 286 7341</span>
                </p>
              </div>
            </div>

            {/* Right: QR Code */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#F6EFDA] p-4 text-center">
              <div className="rounded-lg bg-white p-2.5 shadow-2xs border border-[#EAE3D2]">
                {product.qrUrl ? (
                  <img
                    src={product.qrUrl}
                    alt={`QR code for ${product.name}`}
                    className="h-40 w-40 object-contain"
                  />
                ) : (
                  <DummyQrSvg />
                )}
              </div>
              <p className="mt-3 text-xs font-medium text-[#75191A]">
                Scan to buy or view details
              </p>
              <p className="mt-0.5 text-[11px] text-[#262624]/60 leading-snug">
                Opens this piece on the Irinav Weavers website
              </p>
            </div>
          </div>
        </div>

        <KaraBorder variant="light" />
      </div>
    </div>
  );
}
