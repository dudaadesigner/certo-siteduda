import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Maximum request size (50KB)
const MAX_REQUEST_SIZE = 50000;

// Rate limiting settings
const MAX_SUBMISSIONS_PER_HOUR = 3;
const RATE_LIMIT_WINDOW_HOURS = 1;

// Validation schema with Zod
const BriefingSchema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100),
  sobrenome: z.string().trim().max(100).optional().default(""),
  telefone: z.string().trim().min(1, "Telefone é obrigatório").max(30),
  email: z.string().trim().email("Email inválido").max(254),
  redeSocial: z.string().trim().max(500).optional().default(""),
  nomeTagline: z.string().trim().max(200).optional().default(""),
  significadoNome: z.string().trim().max(2000).optional().default(""),
  sobreEmpresa: z.string().trim().max(3000).optional().default(""),
  auxiliarBriefing: z.string().trim().max(1000).optional().default(""),
  concorrentes: z.string().trim().max(2000).optional().default(""),
  missao: z.string().trim().max(1000).optional().default(""),
  personalidades: z.array(z.string().trim().max(50)).max(24).optional().default([]),
  tresRelevantes: z.string().trim().max(300).optional().default(""),
  publicoAlvo: z.string().trim().max(2000).optional().default(""),
  sentimento: z.string().trim().max(1000).optional().default(""),
  simbolo: z.string().trim().max(1000).optional().default(""),
  paletaCores: z.string().trim().max(1000).optional().default(""),
  corNao: z.string().trim().max(200).optional().default(""),
  atributos: z.string().trim().max(1000).optional().default(""),
  fotoMarca: z.string().trim().max(1000).optional().default(""),
  infosMateriais: z.string().trim().max(2000).optional().default(""),
  destaques: z.string().trim().max(1000).optional().default(""),
  titulosConteudo: z.string().trim().max(1000).optional().default(""),
  produtos: z.array(z.string().trim().max(100)).max(20).optional().default([]),
  musica: z.string().trim().max(500).optional().default(""),
  adicional: z.string().trim().max(3000).optional().default(""),
  // Honeypot field - should always be empty
  _hp_website: z.string().max(0).optional().default(""),
});

type BriefingData = z.infer<typeof BriefingSchema>;

// HTML escape function to prevent XSS
function escapeHtml(text: string | undefined | null): string {
  if (!text) return "";
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return String(text).replace(/[&<>"']/g, (m) => map[m]);
}

// Escape array of strings
function escapeHtmlArray(arr: string[]): string[] {
  return arr.map((item) => escapeHtml(item));
}

// Get client IP from request headers
function getClientIP(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  
  const realIP = req.headers.get("x-real-ip");
  if (realIP) {
    return realIP.trim();
  }
  
  const cfConnectingIP = req.headers.get("cf-connecting-ip");
  if (cfConnectingIP) {
    return cfConnectingIP.trim();
  }
  
  return "unknown";
}

// Check rate limit using Supabase
async function checkRateLimit(supabase: any, ipAddress: string): Promise<{ allowed: boolean; remaining: number }> {
  const windowStart = new Date();
  windowStart.setHours(windowStart.getHours() - RATE_LIMIT_WINDOW_HOURS);
  
  const { count, error } = await supabase
    .from("briefing_rate_limits")
    .select("*", { count: "exact", head: true })
    .eq("ip_address", ipAddress)
    .gte("submitted_at", windowStart.toISOString());
  
  if (error) {
    console.error("Error checking rate limit:", error);
    return { allowed: true, remaining: MAX_SUBMISSIONS_PER_HOUR };
  }
  
  const currentCount = count || 0;
  const remaining = Math.max(0, MAX_SUBMISSIONS_PER_HOUR - currentCount);
  
  return {
    allowed: currentCount < MAX_SUBMISSIONS_PER_HOUR,
    remaining,
  };
}

// Record submission for rate limiting
async function recordSubmission(supabase: any, ipAddress: string): Promise<void> {
  const { error } = await supabase
    .from("briefing_rate_limits")
    .insert({ ip_address: ipAddress });
  
  if (error) {
    console.error("Error recording submission:", error);
  }
  
  // Cleanup old entries occasionally (1% of requests)
  if (Math.random() < 0.01) {
    try {
      await supabase.rpc("cleanup_old_rate_limits");
    } catch (err: unknown) {
      console.warn("Error cleaning up old rate limits:", err);
    }
  }
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  
  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("Missing Supabase configuration");
    return new Response(
      JSON.stringify({ error: "Erro de configuração do servidor." }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
  
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    const clientIP = getClientIP(req);
    console.log("Request from IP:", clientIP);
    
    const rateLimitResult = await checkRateLimit(supabase, clientIP);
    
    if (!rateLimitResult.allowed) {
      console.warn("Rate limit exceeded for IP:", clientIP);
      return new Response(
        JSON.stringify({ 
          error: "Muitas tentativas. Aguarde 1 hora antes de tentar novamente.",
          code: "RATE_LIMIT_EXCEEDED"
        }),
        { 
          status: 429, 
          headers: { 
            "Content-Type": "application/json",
            "Retry-After": "3600",
            ...corsHeaders 
          } 
        }
      );
    }

    const contentLength = req.headers.get("content-length");
    if (contentLength && parseInt(contentLength) > MAX_REQUEST_SIZE) {
      console.warn("Request too large:", contentLength);
      return new Response(
        JSON.stringify({ error: "Requisição muito grande. Limite de 50KB." }),
        { status: 413, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const bodyText = await req.text();
    if (bodyText.length > MAX_REQUEST_SIZE) {
      console.warn("Body too large:", bodyText.length);
      return new Response(
        JSON.stringify({ error: "Requisição muito grande. Limite de 50KB." }),
        { status: 413, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    let rawData: unknown;
    try {
      rawData = JSON.parse(bodyText);
    } catch {
      console.error("Invalid JSON in request body");
      return new Response(
        JSON.stringify({ error: "Formato JSON inválido." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const validationResult = BriefingSchema.safeParse(rawData);
    if (!validationResult.success) {
      const honeypotError = validationResult.error.errors.find(e => e.path.includes("_hp_website"));
      if (honeypotError) {
        console.warn("Honeypot triggered - likely bot submission from IP:", clientIP);
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        });
      }
      
      console.error("Validation errors:", validationResult.error.errors);
      return new Response(
        JSON.stringify({ 
          error: "Dados inválidos. Verifique os campos do formulário.",
          code: "VALIDATION_ERROR"
        }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const data: BriefingData = validationResult.data;
    
    if (data._hp_website && data._hp_website.length > 0) {
      console.warn("Honeypot filled - bot detected from IP:", clientIP);
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    
    console.log("Received valid briefing data for:", data.nome);

    await recordSubmission(supabase, clientIP);

    const safeData = {
      nome: escapeHtml(data.nome),
      sobrenome: escapeHtml(data.sobrenome),
      telefone: escapeHtml(data.telefone),
      email: escapeHtml(data.email),
      redeSocial: escapeHtml(data.redeSocial),
      nomeTagline: escapeHtml(data.nomeTagline),
      significadoNome: escapeHtml(data.significadoNome),
      sobreEmpresa: escapeHtml(data.sobreEmpresa),
      auxiliarBriefing: escapeHtml(data.auxiliarBriefing),
      concorrentes: escapeHtml(data.concorrentes),
      missao: escapeHtml(data.missao),
      personalidades: escapeHtmlArray(data.personalidades),
      tresRelevantes: escapeHtml(data.tresRelevantes),
      publicoAlvo: escapeHtml(data.publicoAlvo),
      sentimento: escapeHtml(data.sentimento),
      simbolo: escapeHtml(data.simbolo),
      paletaCores: escapeHtml(data.paletaCores),
      corNao: escapeHtml(data.corNao),
      atributos: escapeHtml(data.atributos),
      fotoMarca: escapeHtml(data.fotoMarca),
      infosMateriais: escapeHtml(data.infosMateriais),
      destaques: escapeHtml(data.destaques),
      titulosConteudo: escapeHtml(data.titulosConteudo),
      produtos: escapeHtmlArray(data.produtos),
      musica: escapeHtml(data.musica),
      adicional: escapeHtml(data.adicional),
    };

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
          h1 { color: #8b6914; border-bottom: 2px solid #8b6914; padding-bottom: 10px; }
          h2 { color: #666; margin-top: 30px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #555; }
          .value { margin-top: 5px; padding: 10px; background: #f9f9f9; border-radius: 4px; }
          .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 5px; }
          .tag { background: #8b6914; color: white; padding: 4px 12px; border-radius: 20px; font-size: 14px; }
          .header-info { background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 30px; }
        </style>
      </head>
      <body>
        <h1>🎨 Novo Briefing de Identidade Visual</h1>
        
        <div class="header-info">
          <p><strong>Cliente:</strong> ${safeData.nome} ${safeData.sobrenome}</p>
          <p><strong>Email:</strong> ${safeData.email}</p>
          <p><strong>Telefone:</strong> ${safeData.telefone}</p>
          <p><strong>Rede Social:</strong> ${safeData.redeSocial || 'Não informado'}</p>
        </div>

        <h2>📌 Sobre a Marca</h2>
        
        <div class="field">
          <div class="label">Nome e Tagline:</div>
          <div class="value">${safeData.nomeTagline || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Significado do Nome:</div>
          <div class="value">${safeData.significadoNome || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Sobre a Empresa:</div>
          <div class="value">${safeData.sobreEmpresa || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Quem auxilia no briefing:</div>
          <div class="value">${safeData.auxiliarBriefing || 'Não informado'}</div>
        </div>

        <h2>🎯 Mercado e Missão</h2>

        <div class="field">
          <div class="label">Concorrentes:</div>
          <div class="value">${safeData.concorrentes || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Missão e Palavras-chave:</div>
          <div class="value">${safeData.missao || 'Não informado'}</div>
        </div>

        <h2>✨ Personalidade da Marca</h2>

        <div class="field">
          <div class="label">Características selecionadas:</div>
          <div class="tags">
            ${safeData.personalidades.length > 0 ? safeData.personalidades.map(p => `<span class="tag">${p}</span>`).join('') : '<span>Não informado</span>'}
          </div>
        </div>

        <div class="field">
          <div class="label">3 mais relevantes:</div>
          <div class="value">${safeData.tresRelevantes || 'Não informado'}</div>
        </div>

        <h2>👥 Público-Alvo</h2>

        <div class="field">
          <div class="label">Descrição do público:</div>
          <div class="value">${safeData.publicoAlvo || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Sentimento desejado:</div>
          <div class="value">${safeData.sentimento || 'Não informado'}</div>
        </div>

        <h2>🎨 Elementos Visuais</h2>

        <div class="field">
          <div class="label">Símbolo:</div>
          <div class="value">${safeData.simbolo || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Paleta de Cores:</div>
          <div class="value">${safeData.paletaCores || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Cores a evitar:</div>
          <div class="value">${safeData.corNao || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Atributos visuais:</div>
          <div class="value">${safeData.atributos || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Foto/Imagem que representa a marca:</div>
          <div class="value">${safeData.fotoMarca || 'Não informado'}</div>
        </div>

        <h2>📱 Informações para Materiais</h2>

        <div class="field">
          <div class="label">Informações de contato:</div>
          <div class="value">${safeData.infosMateriais || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Destaques do Instagram:</div>
          <div class="value">${safeData.destaques || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Títulos de conteúdo:</div>
          <div class="value">${safeData.titulosConteudo || 'Não informado'}</div>
        </div>

        <h2>📦 Aplicação da Identidade</h2>

        <div class="field">
          <div class="label">Produtos selecionados:</div>
          <div class="tags">
            ${safeData.produtos.length > 0 ? safeData.produtos.map(p => `<span class="tag">${p}</span>`).join('') : '<span>Não informado</span>'}
          </div>
        </div>

        <h2>🎵 Extras</h2>

        <div class="field">
          <div class="label">Música inspiracional:</div>
          <div class="value">${safeData.musica || 'Não informado'}</div>
        </div>

        <div class="field">
          <div class="label">Informações adicionais:</div>
          <div class="value">${safeData.adicional || 'Não informado'}</div>
        </div>

        <hr style="margin-top: 40px; border: none; border-top: 1px solid #ddd;">
        <p style="color: #999; font-size: 12px; text-align: center;">
          Enviado através do site Duda Designer
        </p>
      </body>
      </html>
    `;

    const emailResponse = await resend.emails.send({
      from: "Duda Designer <onboarding@resend.dev>",
      to: ["duda.adesigner@gmail.com"],
      subject: `Novo Briefing: ${safeData.nome} ${safeData.sobrenome} - ${safeData.nomeTagline || 'Identidade Visual'}`,
      html: emailHtml,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: unknown) {
    console.error("Error in send-briefing function:", error);
    return new Response(
      JSON.stringify({ error: "Erro ao processar o briefing. Tente novamente." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);