export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method === "POST") {
      try {
        const data = await request.json();
        const { product, price, playerId, txNumber } = data;

        const message =
          "🚨 *طلب جديد من متجر VEXORA* 🚨\n\n" +
          "🎮 *المنتج:* " + product + "\n" +
          "💰 *المبلغ:* " + price + " ل.س\n" +
          "🆔 *آيدي اللاعب / الحساب:* `" + playerId + "`\n" +
          "🧾 *رقم عملية شام كاش:* `" + txNumber + "`\n" +
          "⏰ *الوقت:* " + new Date().toLocaleString("ar-SY", { timeZone: "Asia/Damascus" });

        const tgUrl = "https://api.telegram.org/bot" + env.TG_TOKEN + "/sendMessage";
        const tgResponse = await fetch(tgUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: env.TG_CHAT_ID,
            text: message,
            parse_mode: "Markdown",
          }),
        });

        if (tgResponse.ok) {
          return new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        } else {
          return new Response(JSON.stringify({ success: false, error: "Telegram Error" }), {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
      } catch (err) {
        return new Response(JSON.stringify({ success: false, error: err.message }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    return new Response("VEXORA API Active", { status: 200 });
  },
};
