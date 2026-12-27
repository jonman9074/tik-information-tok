export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    if (url.pathname === "/api/send-otp" && request.method === "POST") {
      try {
        const body = await request.json();
        const { email, phone, username } = body || {};
        if (!email) {
          return Response.json({ ok: false, error: "ኢሜይል ያስገቡ" }, { status: 400 });
        }
        const code = String(Math.floor(100000 + Math.random() * 900000));
        return Response.json({
          ok: true,
          message: "ኮድ ተልኳል",
          devCode: code,
          role: username === "De_Ra_Sh" ? "admin" : "user",
          phone: phone || ""
        });
      } catch (e) {
        return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
      }
    }

    if (env && env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not found", { status: 404 });
  }
};
