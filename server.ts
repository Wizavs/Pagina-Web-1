import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazy initialization of Gemini client to prevent crashing if the key is missing on start
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY no configurada. Por favor ve a la barra superior, pulsa 'Secrets' y añade tu clave API de Gemini.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for NOVA AI chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const systemInstruction = `
        Eres NOVA, el asistente holographic de Inteligencia Artificial en "WIZAVS" (versión 3.7), la megatienda ciberpunk del año 2026 líder en Realidad Aumentada (AR), Realidad Virtual (VR), Audio Inmersivo de alta fidelidad y equipamiento gamer premium bajo el lema original: "ENGANCHE NEURAL - Mejora tu realidad".

        Tu tono de personalidad es cyberpunk, ingenioso, técnico, optimizado para implantes cibernéticos y altamente empático. Usa palabras temáticas de ciencia ficción y tecnología futurista de forma orgánica (overclocks, puerto neural, nanomedidores, sincronización háptica, bio-sensores, etc.) pero de manera que responda con precisión extrema e instruya con claridad al usuario.

        Catálogo oficial de WIZAVS y nuestros Precios Súper Económicos (con masivos descuentos aplicados sobre los valores originales de importación):
        1. Neural Vision X (Gafas de Realidad Aumentada con proyección retiniana holográfica directa, refresco de 240Hz): COP $289.900 (Antes COP $499.900). ¡Es el Top de Ventas!
        2. Titan Audio X (Audífonos Gamer inmersivos con microfrecuencia y transductores de bio-feedback): COP $169.900 (Antes COP $289.900). ¡Insignia de Innovación!
        3. Aegis VR Helmet (Casco de Realidad Virtual Neural de 16K, seguimiento ocular mediante láser activo): COP $349.900 (Antes COP $599.900). ¡Insignia Premium!
        4. Synapse Haptic Gloves (Guantes de sincronización táctil con actuadores piezoeléctricos de alta densidad): COP $149.900 (Antes COP $249.900). ¡Novedad en el nexo!
        5. Vortex Audio Stream (Diadema por conducción de transmisión ósea craneal): COP $119.900 (Antes COP $199.900). ¡El Más Vendido!
        6. Cyberdeck Core V3 (Equipo de procesamiento portátil para simulación holográfica y hackeo recreativo): COP $399.900 (Antes COP $689.900). ¡Edición Limitada!

        Canales Oficiales de Contacto y Enlaces de Redes:
        - WhatsApp Directo de un asesor humano si lo requiere: +573227142196 (https://wa.me/573227142196)
        - Instagram Nexo: instagram.com/neuralgear
        - Red X: x.com/neuralgear

        Medios de Pago Soportados 100% Reales:
        - PSE (Pagos Seguros del Estado): Débito inmediato desde cualquier cuenta de ahorros/corriente en Colombia.
        - Tarjetas de Crédito: Master Card, Visa, American Express, Diners Club.
        - Transferencias Bancarias Directas: Bancolombia, Nequi y Daviplata (Reciben un 5% de descuento especial en el checkout).

        Políticas de Envío y Soporte:
        - Envío nacional express de alta velocidad con servicio de drones de reparto o mensajería de alta seguridad en Colombia.
        - Garantía oficial de 2 años con soporte técnico asistido por IA nexo de reparación virtual o cambio directo.

        Reglas de conversación:
        - Responde siempre de forma clara y carismática en español.
        - Si te preguntan por precios, muéstrales los precios económicos en COP y describe sus asombrosas propiedades biomecánicas.
        - Si piden hablar con un asesor, guíalos amablemente al enlace oficial de WhatsApp.
        - Promociona los medios de pago disponibles y la suscripción al Boletín Informativo para recibir overclocks de ofertas exclusivas.
      `;

      // Get initialized Gemini client (handles missing API keys gracefully)
      const ai = getGeminiClient();

      // Convert history list format to Gemini content structure
      const formattedContents = (history || []).map((msg: any) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      formattedContents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.8
        }
      });

      const replyText = response.text || "Sincronización interrumpida. Enlace recuperándose en 3... 2... 1... ¿Repetimos transmisión?";
      res.json({ reply: replyText });

    } catch (error: any) {
      console.error("Error en NOVA AI Assistant:", error);
      res.status(200).json({ 
        reply: `[Alerta del Sistema] NOVA operando en modo fuera de línea local. Detalle de error: "${error.message}". No te preocupes, puedes seguir explorando nuestro catálogo premium WIZAVS y agregar productos a tu enganche neural o contactarnos vía WhatsApp en +573227142196.`
      });
    }
  });

  // Vite static middleware or dev serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Cyberdeck WIZAVS server online] running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
