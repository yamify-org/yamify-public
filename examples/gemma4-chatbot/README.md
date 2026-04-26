# Yamify Gemma 4 Chatbot (Deploy-ready)

This is a tiny web chatbot that uses **Yamify Inference** (Gemma 4) behind the scenes.

## Deploy on Yamify (Custom App)

1. In Yamify: **Deploy from GitHub or ZIP**
2. Paste this repo URL (or this folder if you forked):  
   `https://github.com/yamify-org/yamify/tree/main/examples/gemma4-chatbot`
3. Set env var:
   - `YAMIFY_INFERENCE_API_KEY` = your key from **Dashboard → Settings → Gemma Inference**
4. Deploy → open your app URL.

## Local dev

```bash
npm i
export YAMIFY_INFERENCE_API_KEY="yamify_sk_..."
npm run dev
```

Then open: `http://localhost:3000`

