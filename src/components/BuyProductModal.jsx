import React from 'react';
import { X, MapPin, Phone, ExternalLink } from 'lucide-react';
import { IrinavLogo, KaraBorder } from './IrinavBrand';
import { WEBSITE_PRODUCTS_BASE } from '../data/products';

export default function BuyProductModal({ isOpen, product, onClose }) {
  if (!isOpen || !product) return null;

  const targetUrl = product.websiteUrl || WEBSITE_PRODUCTS_BASE;
  const qrSrc = product.qrUrl || '/qr/all-products.png';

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

            {/* Right: Real Scannable Product QR Code */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#F6EFDA] p-4 text-center">
              <div className="rounded-lg bg-white p-2.5 shadow-2xs border border-[#EAE3D2]">
                <img
                  src={qrSrc}
                  alt={`QR code for ${product.name}`}
                  className="h-40 w-40 object-contain"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-[#75191A]">
                Scan to buy or view details
              </p>
              <a
                href={targetUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#262624]/65 hover:text-[#75191A] hover:underline"
              >
                <span>Open product page</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <KaraBorder variant="light" />
      </div>
    </div>
  );
}
