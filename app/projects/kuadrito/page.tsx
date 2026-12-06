import type { Metadata } from "next";
import CaseStudy, { type CaseCopy } from "../case-study";

export const metadata: Metadata = {
  title: "Kuadrito, a money and life planner | Juan Guillermo Barrios",
  description: "A live web app that turns bank statements, bank messages, receipts and voice notes into clean movements, then explains where the money goes with rule-based insights and private product analytics.",
  alternates: { canonical: "/projects/kuadrito" },
};

const shots = (alt: [string, string, string]) => [
  { src: "/shots/kuadrito-money.jpg", alt: alt[0], width: 390, height: 844, phone: true },
  { src: "/shots/kuadrito-insights.jpg", alt: alt[1], width: 390, height: 844, phone: true },
  { src: "/shots/kuadrito-categories.jpg", alt: alt[2], width: 390, height: 844, phone: true },
];

const content: Record<"en" | "es", CaseCopy> = {
  en: {
    label: "WEB APP · DATA PIPELINE · LIVE",
    title: "Kuadrito, a money and life planner",
    summary: "A web app I designed, built and run at kuadrito.com. Under the screens it is a data pipeline: messy inputs in, clean de-duplicated movements out, and rules that turn them into plain advice.",
    tags: ["PDF and text parsing", "Deduplication", "Rule-based insights", "Product analytics", "Live app"],
    blocks: [
      { heading: "Problem", text: "Typing every expense by hand does not last. The data exists, but it is scattered: statement PDFs with their own formats, bank notification emails and texts, card payments, paper receipts." },
      { heading: "Data", text: "Bank statement PDFs read on the device, bank emails and texts, Apple Wallet payments sent by an iOS Shortcut, receipt photos, voice notes and typed lines such as “café 8 mil”." },
      { heading: "Method", list: ["Parse each source into one movement format: dates, amounts with any thousands separator, and the sign inferred from how the running balance moves.", "Give every line a stable id, so importing the same statement twice adds nothing, and hold look-alikes for review instead of guessing.", "Run a rules engine over the clean data: spending pace against the pay cycle, category caps, small repeated purchases, subscriptions, top merchants and goals.", "Merge edits from several devices with a three-way merge, so nothing is lost and deleted items do not come back.", "Count product events first-party: a whitelist of events, pseudonymous per-day counters and retention cohorts, with no third-party tracker."] },
      { heading: "Validation", text: "The statement parser matched a real bank statement's own totals exactly. Automated tests cover the parsers, the insights, the sync merge and the analytics events, and a review sheet shows every parsed line before anything is saved." },
      { heading: "Result", text: "A live app with accounts that sync across devices: what is left this cycle, a forecast of the end of the cycle, category caps, a calendar of what each day cost, plus tasks, notes and habits linked to the money. An admin panel answers whether people come back and what they use." },
      { heading: "AI, used with care", text: "Open AI models read a receipt photo or a voice note and propose the movement; the person checks every field before it is saved. The app also connects to ChatGPT and Claude, which can read and add data but never delete it." },
      { heading: "Tools", text: "JavaScript (no framework), pdf.js, Cloudflare Workers and D1, service worker for offline use, Node tests. AI coding assistants sped up the build; the data rules, the checks and the product decisions are mine." },
    ],
    demoTitle: "Screens with sample data",
    demoNote: "Screenshots from a local test account with invented movements.",
    images: shots(["Kuadrito money summary with what is left this cycle and quick actions", "Kuadrito insights: end-of-cycle forecast, items to review and fixed bills", "Kuadrito categories with monthly caps and spending bars"]),
    links: [["Open Kuadrito", "https://kuadrito.com"]],
  },
  es: {
    label: "APP WEB · FLUJO DE DATOS · EN VIVO",
    title: "Kuadrito, planeador de plata y vida",
    summary: "Una app web que diseñé, construí y mantengo en kuadrito.com. Debajo de las pantallas es un flujo de datos: entran datos desordenados, salen movimientos limpios y sin duplicados, y unas reglas los convierten en consejos claros.",
    tags: ["Lectura de PDF y texto", "Deduplicación", "Insights por reglas", "Analítica de producto", "App en vivo"],
    blocks: [
      { heading: "Problema", text: "Anotar cada gasto a mano no dura. Los datos existen, pero están regados: extractos en PDF con formatos propios, correos y mensajes del banco, pagos con tarjeta y facturas en papel." },
      { heading: "Datos", text: "Extractos bancarios en PDF leídos en el dispositivo, correos y mensajes del banco, pagos de Apple Wallet enviados por un atajo de iOS, fotos de facturas, notas de voz y líneas escritas como “café 8 mil”." },
      { heading: "Método", list: ["Convertir cada fuente a un solo formato de movimiento: fechas, montos con cualquier separador de miles y el signo inferido según cómo se mueve el saldo.", "Dar a cada línea un id estable para que importar el mismo extracto dos veces no agregue nada, y dejar los parecidos para revisión en vez de adivinar.", "Pasar los datos limpios por un motor de reglas: ritmo de gasto frente al ciclo de pago, topes por categoría, gastos hormiga, suscripciones, comercios principales y metas.", "Unir cambios de varios dispositivos con un merge de tres vías, para que nada se pierda y lo borrado no vuelva.", "Medir el uso del producto con datos propios: lista cerrada de eventos, contadores diarios seudónimos y cohortes de retención, sin rastreadores de terceros."] },
      { heading: "Validación", text: "El lector de extractos cuadró exactamente con los totales de un extracto bancario real. Pruebas automáticas cubren los lectores, los insights, el merge de sincronización y los eventos de analítica, y una hoja de revisión muestra cada línea antes de guardar." },
      { heading: "Resultado", text: "Una app en vivo con cuentas que se sincronizan entre dispositivos: cuánto queda del ciclo, un pronóstico de cómo termina, topes por categoría, un calendario de lo que costó cada día, y tareas, notas y hábitos conectados con la plata. Un panel de administración responde si la gente vuelve y qué usa." },
      { heading: "IA, con criterio", text: "Modelos de IA abiertos leen una foto de factura o una nota de voz y proponen el movimiento; la persona revisa cada campo antes de guardarlo. La app también se conecta con ChatGPT y Claude, que pueden leer y agregar datos, pero nunca borrarlos." },
      { heading: "Herramientas", text: "JavaScript (sin framework), pdf.js, Cloudflare Workers y D1, service worker para uso sin internet y pruebas en Node. Asistentes de IA aceleraron la construcción; las reglas de datos, las verificaciones y las decisiones de producto son mías." },
    ],
    demoTitle: "Pantallas con datos de ejemplo",
    demoNote: "Capturas de una cuenta local de prueba con movimientos inventados.",
    images: shots(["Resumen de dinero en Kuadrito con lo que queda del ciclo y accesos rápidos", "Insights de Kuadrito: pronóstico del fin de ciclo, movimientos por revisar y gastos fijos", "Categorías de Kuadrito con topes mensuales y barras de gasto"]),
    links: [["Abrir Kuadrito", "https://kuadrito.com"]],
  },
};

export default function Page() { return <CaseStudy content={content} />; }
