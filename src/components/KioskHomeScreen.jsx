import React, { useState, useRef } from 'react';
import { Upload, Settings, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';
import { IrinavLogo, KaraBorder } from './IrinavBrand';

export default function KioskHomeScreen({
  hasApiKey,
  products,
  onSelectProduct,
  onAddCustomProduct,
  onOpenApiKeyModal,
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [customCategory, setCustomCategory] = useState('saree');
  const [customName, setCustomName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      await onAddCustomProduct(file, customCategory, customName.trim());
      setUploadOpen(false);
      setCustomName('');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="flex h-screen w-screen flex-col bg-[#FAF7F0] text-[#262624] overflow-hidden">
      {/* Clean Editorial Header */}
      <header className="flex h-[84px] shrink-0 items-center justify-between border-b border-[#E5DEC9] bg-[#FAF7F0] px-10">
        <div className="flex items-center gap-5">
          <IrinavLogo variant="maroon" size="md" />
          <div className="hidden sm:block h-8 w-px bg-[#DFD7C1]" />
          <p className="hidden sm:block text-xs tracking-wide text-[#262624]/65">
            Virtual Try-On Kiosk · Irinave, Kannur
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setUploadOpen(true)}
            className="flex items-center gap-2 rounded-full border border-[#D8CEB8] bg-white/80 px-4 py-2 text-xs font-medium text-[#262624] hover:border-[#75191A] hover:text-[#75191A] transition cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Add sample</span>
          </button>

          <button
            onClick={onOpenApiKeyModal}
            className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
              hasApiKey
                ? 'border-[#D8CEB8] bg-white/80 text-[#262624]/75 hover:border-[#75191A] hover:text-[#75191A]'
                : 'border-[#75191A] bg-[#75191A] text-[#F6EFDA] hover:bg-[#5E1314]'
            }`}
            title="API settings"
          >
            <Settings className="h-3.5 w-3.5" />
            <span>{hasApiKey ? 'Settings' : 'Connect API'}</span>
          </button>
        </div>
      </header>

      {/* Calm Title + Category Navigation */}
      <section className="shrink-0 border-b border-[#EAE3D2] bg-[#FAF7F0] px-10 pt-6 pb-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-brand-serif text-3xl sm:text-[34px] font-normal text-[#75191A] leading-tight">
              Handwoven in Irinave
            </h1>
            <p className="mt-1 text-sm text-[#262624]/65">
              Choose a piece below to preview how it drapes on you.
            </p>
          </div>

          {/* Minimal Category Tabs */}
          <nav className="flex items-center gap-1.5" aria-label="Product categories">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-sm transition cursor-pointer ${
                    active
                      ? 'bg-[#75191A] text-[#F6EFDA] font-medium'
                      : 'text-[#262624]/75 hover:bg-[#F6EFDA] hover:text-[#75191A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Editorial Product Grid */}
      <main className="flex-1 overflow-y-auto px-10 py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-6">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E7E0CE] bg-white text-left transition-all duration-200 hover:border-[#75191A]/45 hover:shadow-lg hover:shadow-[#75191A]/5 cursor-pointer"
            >
              {/* Clean Loom Cream Product Frame — zero clutter or badges */}
              <div className="relative flex h-72 w-full items-center justify-center overflow-hidden bg-[#F6EFDA] p-6">
                <img
                  src={product.frontUrl}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>

              {/* Clear Hierarchy: Product Name & Price FIRST, subtle weave info below */}
              <div className="flex flex-1 flex-col justify-between px-5 py-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-brand-sans text-[15px] font-semibold leading-snug text-[#262624] group-hover:text-[#75191A] transition-colors">
                    {product.name}
                  </h2>
                  <span className="shrink-0 font-brand-sans text-[15px] font-semibold text-[#75191A]">
                    {product.price}
                  </span>
                </div>

                <p className="mt-2 text-xs text-[#262624]/55 leading-relaxed">
                  {product.weave}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Subtle Footer + Official Kara Border */}
      <footer className="shrink-0 bg-[#FAF7F0]">
        <div className="flex h-10 items-center justify-between border-t border-[#EAE3D2] px-10 text-xs text-[#262624]/60">
          <span>Irinav Weavers Indl. Co-op. Society Ltd. · Irinave, Kannapuram, Kerala</span>
          <span>Pure handloom cotton</span>
        </div>
        <KaraBorder variant="light" />
      </footer>

      {/* Add Sample Modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#262624]/55 backdrop-blur-[2px] p-6">
          <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] shadow-2xl">
            <div className="p-7">
              <button
                onClick={() => setUploadOpen(false)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-[#262624]/60 hover:bg-[#F6EFDA] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#75191A]">
                Custom sample
              </p>
              <h3 className="mt-1 font-brand-serif text-2xl text-[#75191A]">
                Add a handloom piece
              </h3>
              <p className="mt-1.5 text-xs text-[#262624]/65 leading-relaxed">
                Upload a front-facing photo on a plain background to preview it in the kiosk.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#262624]/75 mb-2">
                    Garment type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'mundu', label: 'Mundu' },
                      { id: 'saree', label: 'Saree' },
                      { id: 'shirt', label: 'Shirt' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCustomCategory(opt.id)}
                        className={`rounded-lg border py-2 text-xs font-medium transition cursor-pointer ${
                          customCategory === opt.id
                            ? 'border-[#75191A] bg-[#75191A] text-[#F6EFDA]'
                            : 'border-[#DDD5C1] bg-white text-[#262624] hover:border-[#75191A]/50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#262624]/75 mb-1.5">
                    Product name (optional)
                  </label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g. Irinav Kasavu Mundu"
                    className="w-full rounded-lg border border-[#DDD5C1] bg-white px-3.5 py-2.5 text-sm text-[#262624] focus:border-[#75191A] focus:outline-none"
                  />
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#75191A] py-3 text-sm font-medium text-[#F6EFDA] hover:bg-[#5E1314] disabled:opacity-60 transition cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  <span>{isUploading ? 'Preparing garment...' : 'Choose photo'}</span>
                </button>
              </div>
            </div>
            <KaraBorder variant="light" />
          </div>
        </div>
      )}
    </div>
  );
}
