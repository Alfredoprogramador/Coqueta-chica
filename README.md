<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/863fc68b-03b8-4439-a0ef-ce77fe2d2363

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Product catalog

The storefront reads its catalog from `src/data/products.ts`, not Firestore.
To change products, update that file and rebuild and deploy the site.
Existing Firestore data is not deleted by this configuration.
