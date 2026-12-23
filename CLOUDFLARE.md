# Deploy na Cloudflare Pages (ramo `cloudflare-pages`)

- Build command: `npx vite build`  |  Output directory: `dist`
- `functions/api/diagnostico.ts` e `functions/api/health.ts` substituem as rotas Express de `server.ts` (que continua no repositório, só para desenvolvimento local e para a Vercel enquanto existir).
- Variáveis (Cloudflare Pages > Settings > Variables and Secrets, como **Secret**):
  - `N8N_WEBHOOK_URL` — URL do webhook n8n. Se não existir, usa-se o URL por omissão do código (ngrok, instável: trocar por um túnel estável).
  - `GEMINI_API_KEY` — opcional; só serve para o motor de contingência.
- O cliente já NÃO pode escolher o webhook (campo `n8nWebhookUrl` ignorado no servidor).
- Limites: o cache de 24h e o limite de 5 pedidos/10 min por IP vivem na memória de cada instância do Worker (melhor esforço). Para limites rígidos, usar o limite do n8n (já existe) ou KV/rate limiting da Cloudflare.
