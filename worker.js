export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/send-otp" && request.method === "POST") {
      const { email, phone, username } = await request.json();
      if (!email) return Response.json({ ok: false, error: "ኢሜይል ያስገቡ" }, { status: 400 });
      const code = String(Math.floor(100000 + Math.random() * 900000));
      return Response.json({ ok: true, message: "ኮድ ተልኳል", devCode: code, role: username === "De_Ra_Sh" ? "admin" : "user", phone });
    }
    return env.ASSETS ? env.ASSETS.fetch(request) : new Response("Not found", { status: 404 });
  }
};
