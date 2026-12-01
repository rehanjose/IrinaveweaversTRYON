import React, { useState, useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  GEMINI_TRYON_MODELS,
  getSavedApiKey,
  saveApiKey,
  getSavedModel,
  saveModel,
} from '../utils/geminiTryOn';
import { IrinavLogo, KaraBorder } from './IrinavBrand';

export default function ApiKeyModal({ isOpen, onClose, onSaved }) {
  const [apiKey, setApiKey] = useState('');
  const [modelId, setModelId] = useState('gemini-2.5-flash-image');

  useEffect(() => {
    if (isOpen) {
      setApiKey(getSavedApiKey());
      setModelId(getSavedModel());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    saveApiKey(apiKey);
    saveModel(modelId);
    onSaved?.(apiKey.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#262624]/60 backdrop-blur-[2px] p-6">
      <form
        onSubmit={handleSave}
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] text-[#262624] shadow-2xl"
      >
        <div className="p-7">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-2 text-[#262624]/60 hover:bg-[#F6EFDA] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="mb-4">
            <IrinavLogo variant="maroon" size="sm" />
          </div>

          <h2 className="font-brand-serif text-2xl text-[#75191A]">Kiosk API settings</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#262624]/70">
            Stored locally in this browser for generating virtual try-on previews.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#262624]/75 mb-1.5">
                Gemini API key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your API key"
                required
                className="w-full rounded-lg border border-[#DDD5C1] bg-white px-3.5 py-2.5 text-xs text-[#262624] focus:border-[#75191A] focus:outline-none"
              />
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#75191A] hover:underline"
              >
                Open Google AI Studio
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#262624]/75 mb-1.5">
                Model
              </label>
              <select
                value={modelId}
                onChange={(e) => setModelId(e.target.value)}
                className="w-full rounded-lg border border-[#DDD5C1] bg-white px-3.5 py-2.5 text-xs text-[#262624] focus:border-[#75191A] focus:outline-none"
              >
                {GEMINI_TRYON_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#DDD5C1] bg-white px-4 py-2.5 text-xs font-medium text-[#262624] hover:border-[#75191A] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#75191A] px-5 py-2.5 text-xs font-medium text-[#F6EFDA] hover:bg-[#5E1314] cursor-pointer"
            >
              Save settings
            </button>
          </div>
        </div>
        <KaraBorder variant="light" />
      </form>
    </div>
  );
}
