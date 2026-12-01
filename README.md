# Irinav Weavers — Virtual Try-On Kiosk

Exhibition stall virtual try-on kiosk prototype for **Irinav Weavers Indl. Co-op. Society Ltd.** (Irinave, Kannur, Kerala).

## Features
- **Handloom Catalog**: Kerala Mundu, Handloom Sarees, and Handloom Shirts
- **Kiosk Photo Capture**: Timed step-back camera capture (or photo upload)
- **Cultural Mirror-Drape**: Flip draping side for Mundu & Sarees
- **Identity-Preserving AI Try-On**: Powered by Google Gemini (`gemini-2.5-flash-image`), preserving the customer's exact face, body shape, posture, and lighting
- **Buy / Product Details Modal**: Displays weave details, care instructions, society contact info, and a scannable QR code

## Local Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   *(Or enter your key directly inside **Settings** in the app.)*
3. Start the dev server:
   ```bash
   npm run dev
   ```
