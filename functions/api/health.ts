export const onRequestGet = async () =>
  new Response(JSON.stringify({ status: "ok", service: "clinicas-digitais", timestamp: new Date().toISOString() }), {
    headers: { "Content-Type": "application/json" }
  });
