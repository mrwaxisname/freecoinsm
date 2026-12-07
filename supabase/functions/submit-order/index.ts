import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const WA_NUMBER = "2348165211547";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/twilio";

const clean = (v: unknown, max = 500) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));

    const message = clean(body.message, 4000);
    if (!message) {
      return new Response(JSON.stringify({ error: "Message is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const record = {
      name: clean(body.name, 120) || null,
      email: clean(body.email, 200) || null,
      project: clean(body.project, 200) || null,
      template: clean(body.template, 120) || null,
      speed: clean(body.speed, 60) || null,
      eta: clean(body.eta, 120) || null,
      message,
      source: clean(body.source, 60) || "crypto_site_offer",
    };

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    const { data, error } = await supabase
      .from("website_orders")
      .insert(record)
      .select("id")
      .single();

    if (error) {
      console.error("Failed to store order:", error.message);
      return new Response(
        JSON.stringify({ error: "Could not store order", details: error.message }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Optional: push the order straight into the WhatsApp inbox via Twilio,
    // when a Twilio connection is linked to this project.
    let delivered = false;
    let deliveryError: string | null = null;
    const lovableKey = Deno.env.get("LOVABLE_API_KEY");
    const twilioKey = Deno.env.get("TWILIO_API_KEY");
    const twilioFrom = Deno.env.get("TWILIO_WHATSAPP_FROM");

    if (lovableKey && twilioKey && twilioFrom) {
      const res = await fetch(`${GATEWAY_URL}/Messages.json`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${lovableKey}`,
          "X-Connection-Api-Key": twilioKey,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          To: `whatsapp:+${WA_NUMBER}`,
          From: twilioFrom.startsWith("whatsapp:") ? twilioFrom : `whatsapp:${twilioFrom}`,
          Body: `New order #${data.id.slice(0, 8)}\n\n${message}`,
        }),
      });

      if (res.ok) {
        delivered = true;
      } else {
        deliveryError = await res.text();
        console.error(`WhatsApp delivery failed [${res.status}]: ${deliveryError}`);
      }
    }

    return new Response(
      JSON.stringify({
        ok: true,
        id: data.id,
        delivered,
        deliveryError,
        whatsappUrl: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("submit-order error:", msg);
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
