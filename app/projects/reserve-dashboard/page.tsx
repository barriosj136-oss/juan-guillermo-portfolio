import type { Metadata } from "next";
import CaseStudy, { type CaseCopy } from "../case-study";

export const metadata: Metadata = {
  title: "Reserve & Rolling Risk Dashboard | Juan Guillermo Barrios",
  description: "A bad-debt reserve workbook rebuilt as an Apps Script dashboard, validated against the workbook's control totals. Public demo with fictional data.",
  alternates: { canonical: "/projects/reserve-dashboard" },
};

const content: Record<"en" | "es", CaseCopy> = {
  en: {
    label: "APPS SCRIPT · RECONCILIATION",
    title: "Reserve & Rolling dashboard",
    summary: "A monthly bad-debt reserve workbook, rebuilt as a dashboard that reads the file, redoes the math and proves it matches before anyone sees a number.",
    tags: ["Excel logic in code", "Control totals", "SVG charts", "Fictional demo data"],
    blocks: [
      { heading: "Problem", text: "The team tracked the 360+ day bad-debt reserve in a large Excel workbook with pivots and running totals. Reading it took time, and an earlier dashboard showed a total far above the real one because it read the wrong tab." },
      { heading: "Data", text: "One workbook per month. Each holds the current reserve plus projections for the months ahead, in a header block that repeats several times (inflows, running totals, final values) and is not wired the same way from one file to the next. Amounts arrive in both es-CO (1.215,60) and en (1,215.60) formats." },
      { heading: "Method", list: ["Find the block the workbook itself totals, instead of trusting a fixed column position.", "Treat each file as a snapshot: its own month is the actual value, later months are projections.", "Merge files into one history in any upload order: an actual always beats a projection, and the newer file wins between equals.", "Rolling risk: each file subtracts its own month from the months after it, so a month is fixed once the next file arrives and only the future is re-projected.", "Keep a running total per account, floored at zero at every step, and read every number with a parser that detects the decimal mark value by value."] },
      { heading: "Validation", text: "Each column is compared with the workbook's own floored totals and the page says whether it matches. On the real file both views matched the control totals to the peso, and the floor explained why the monthly and accumulated figures do not simply add up." },
      { heading: "Result", text: "One screen with the reserve and rolling risk by month, actual and projected months marked apart, a click-to-select chart, a table by collector and a one-step upload that adds to the history instead of replacing it. The internal version runs on Google Apps Script for the team; this public copy uses generated accounts." },
      { heading: "Tools", text: "Google Apps Script, JavaScript, SVG charts, SheetJS for .xlsx, Node tests for the reserve math. AI coding assistants sped up the build; the business rules and the checks against the workbook are mine." },
    ],
    demoTitle: "Live demo with fictional data",
    demoNote: "Accounts, collectors and amounts are generated. The demo holds two monthly files already merged into one history.",
  },
  es: {
    label: "APPS SCRIPT · CONCILIACIÓN",
    title: "Dashboard de reserva y rolling",
    summary: "Un libro de Excel de reserva de cartera reconstruido como dashboard: lee el archivo, rehace las cuentas y demuestra que cuadran antes de mostrar un número.",
    tags: ["Lógica de Excel en código", "Totales de control", "Gráficos SVG", "Datos ficticios"],
    blocks: [
      { heading: "Problema", text: "El equipo seguía la reserva de cartera de más de 360 días en un libro de Excel grande con tablas dinámicas y acumulados. Leerlo tomaba tiempo, y un dashboard anterior mostraba un total muy superior al real porque leía la pestaña equivocada." },
      { heading: "Datos", text: "Un libro por mes. Cada uno trae la reserva actual y proyecciones para los meses siguientes, en un bloque de encabezados que se repite varias veces (entradas, acumulados, valores finales) y no está armado igual de un archivo a otro. Los montos llegan en formato es-CO (1.215,60) y en (1,215.60)." },
      { heading: "Método", list: ["Encontrar el bloque que el propio libro totaliza, en vez de confiar en una posición fija de columna.", "Tratar cada archivo como una foto: su propio mes es el valor real y los meses siguientes son proyecciones.", "Unir los archivos en un solo historial sin importar el orden de carga: un valor real siempre gana a una proyección y, entre iguales, gana el archivo más nuevo.", "Rolling risk: cada archivo resta su propio mes a los meses siguientes, así un mes queda fijo cuando llega el archivo siguiente y solo se reproyecta el futuro.", "Total corrido por cuenta con piso en cero en cada paso, y cada número leído con un parser que detecta el separador decimal valor por valor."] },
      { heading: "Validación", text: "Cada columna se compara con los totales con piso del propio libro y la página dice si cuadra. Con el archivo real ambas vistas cuadraron con los totales de control al peso, y el piso en cero explicó por qué las cifras mensual y acumulada no se suman directamente." },
      { heading: "Resultado", text: "Una pantalla con la reserva y el rolling risk por mes, los meses reales y proyectados marcados aparte, un gráfico para seleccionar el mes, una tabla por cobrador y una carga en un paso que suma al historial en vez de reemplazarlo. La versión interna corre en Google Apps Script para el equipo; esta copia pública usa cuentas generadas." },
      { heading: "Herramientas", text: "Google Apps Script, JavaScript, gráficos SVG, SheetJS para .xlsx y pruebas en Node para la lógica de reserva. Asistentes de IA aceleraron la construcción; las reglas de negocio y las verificaciones contra el libro son mías." },
    ],
    demoTitle: "Demo en vivo con datos ficticios",
    demoNote: "Cuentas, cobradores y montos son generados. La demo trae dos archivos mensuales ya unidos en un solo historial.",
  },
};

export default function Page() { return <CaseStudy content={content} demo="/reserve-dashboard/index.html" />; }
