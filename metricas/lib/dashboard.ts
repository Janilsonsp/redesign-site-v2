import { runReport, runRealtimeReport, type GaRow } from "./ga4";
import { formatGaDate } from "./format";
import type {
  BreakdownItem,
  DashboardData,
  LocationItem,
  PageItem,
  RealtimeData,
  TrendPoint,
} from "./types";

const CHANNEL_LABELS: Record<string, string> = {
  "Organic Search": "Busca orgânica",
  "Paid Search": "Busca paga",
  Direct: "Direto",
  Referral: "Indicação",
  "Organic Social": "Social orgânico",
  "Paid Social": "Social pago",
  Email: "E-mail",
  "Organic Video": "Vídeo orgânico",
  "Paid Video": "Vídeo pago",
  Display: "Display",
  Affiliates: "Afiliados",
  "Cross-network": "Cross-network",
  Unassigned: "Não atribuído",
};

const DEVICE_LABELS: Record<string, string> = {
  desktop: "Desktop",
  mobile: "Mobile",
  tablet: "Tablet",
  smarttv: "Smart TV",
  "(not set)": "Não informado",
};

const EVENT_LABELS: Record<string, string> = {
  page_view: "Visualização de página",
  session_start: "Início de sessão",
  user_engagement: "Engajamento",
  scroll: "Rolagem",
  click: "Clique",
  generate_lead: "Lead",
  whatsapp_click: "Clique no WhatsApp",
  email_click: "Clique no e-mail",
  phone_click: "Clique no telefone",
  file_download: "Download de arquivo",
  form_start: "Início de formulário",
  form_submit: "Envio de formulário",
};

function metric(row: GaRow | undefined, index: number) {
  return Number(row?.metricValues?.[index]?.value ?? 0) || 0;
}

function dimension(row: GaRow | undefined, index: number) {
  return row?.dimensionValues?.[index]?.value ?? "";
}

function translateChannel(value: string) {
  return CHANNEL_LABELS[value] ?? (value || "Não informado");
}

function translateDevice(value: string) {
  return DEVICE_LABELS[value] ?? (value || "Não informado");
}

function translateEvent(value: string) {
  return EVENT_LABELS[value] ?? value;
}

export function normalizeDays(value: string | string[] | undefined) {
  const parsed = Number(Array.isArray(value) ? value[0] : value);
  return [7, 28, 90].includes(parsed) ? parsed : 28;
}

export async function getDashboardData(days: number): Promise<DashboardData> {
  const dateRanges = [{ startDate: `${days}daysAgo`, endDate: "today" }];

  const [summaryReport, trendReport, sourceReport, pageReport, deviceReport, locationReport, conversionReport] =
    await Promise.all([
      runReport({
        dateRanges,
        metrics: [
          { name: "activeUsers" },
          { name: "sessions" },
          { name: "screenPageViews" },
          { name: "averageSessionDuration" },
          { name: "engagementRate" },
        ],
      }),
      runReport({
        dateRanges,
        dimensions: [{ name: "date" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }],
        orderBys: [{ dimension: { dimensionName: "date" } }],
        limit: 400,
      }),
      runReport({
        dateRanges,
        dimensions: [{ name: "sessionDefaultChannelGroup" }],
        metrics: [{ name: "sessions" }],
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        limit: 8,
      }),
      runReport({
        dateRanges,
        dimensions: [{ name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }],
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 10,
      }),
      runReport({
        dateRanges,
        dimensions: [{ name: "deviceCategory" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
      }),
      runReport({
        dateRanges,
        dimensions: [{ name: "city" }, { name: "region" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 10,
      }),
      runReport({
        dateRanges,
        dimensions: [{ name: "eventName" }],
        metrics: [{ name: "eventCount" }],
        dimensionFilter: {
          filter: {
            fieldName: "eventName",
            inListFilter: {
              values: ["generate_lead", "whatsapp_click", "email_click", "phone_click"],
              caseSensitive: true,
            },
          },
        },
        orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
        limit: 10,
      }),
    ]);

  const summaryRow = summaryReport.rows?.[0];
  const conversionRows = (conversionReport.rows ?? []).map((row) => ({
    name: dimension(row, 0),
    value: metric(row, 1),
  }));

  const summary = {
    users: metric(summaryRow, 0),
    sessions: metric(summaryRow, 1),
    views: metric(summaryRow, 2),
    avgDuration: metric(summaryRow, 3),
    engagementRate: metric(summaryRow, 4),
    leads: conversionRows.find((row) => row.name === "generate_lead")?.value ?? 0,
  };

  const trend: TrendPoint[] = (trendReport.rows ?? []).map((row) => ({
    date: formatGaDate(dimension(row, 0)),
    users: metric(row, 1),
    sessions: metric(row, 2),
  }));

  const sources: BreakdownItem[] = (sourceReport.rows ?? [])
    .map((row) => ({
      label: translateChannel(dimension(row, 0)),
      value: metric(row, 1),
    }))
    .filter((item) => item.value > 0);

  const pages: PageItem[] = (pageReport.rows ?? []).map((row) => ({
    path: dimension(row, 0) || "/",
    views: metric(row, 1),
  }));

  const devices: BreakdownItem[] = (deviceReport.rows ?? [])
    .map((row) => ({
      label: translateDevice(dimension(row, 0)),
      value: metric(row, 1),
    }))
    .filter((item) => item.value > 0);

  const locations: LocationItem[] = (locationReport.rows ?? []).map((row) => ({
    city: dimension(row, 0) || "Não informado",
    region: dimension(row, 1) || "Não informado",
    users: metric(row, 1),
  }));

  const conversions: BreakdownItem[] = conversionRows
    .map((row) => ({
      label: translateEvent(row.name),
      value: row.value,
    }))
    .filter((item) => item.value > 0);

  return {
    days,
    summary,
    trend,
    sources,
    pages,
    devices,
    locations,
    conversions,
  };
}

export async function getRealtimeData(): Promise<RealtimeData> {
  const [summaryReport, pagesReport, eventsReport] = await Promise.all([
    runRealtimeReport({
      metrics: [{ name: "activeUsers" }],
    }),
    runRealtimeReport({
      dimensions: [{ name: "unifiedPagePathScreen" }],
      metrics: [{ name: "activeUsers" }],
      orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
      limit: 5,
    }),
    runRealtimeReport({
      dimensions: [{ name: "eventName" }],
      metrics: [{ name: "eventCount" }],
      orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
      limit: 5,
    }),
  ]);

  const pages: BreakdownItem[] = (pagesReport.rows ?? [])
    .map((row) => ({
      label: dimension(row, 0) || "/",
      value: metric(row, 1),
    }))
    .filter((item) => item.value > 0);

  const events: BreakdownItem[] = (eventsReport.rows ?? [])
    .map((row) => ({
      label: translateEvent(dimension(row, 0)),
      value: metric(row, 1),
    }))
    .filter((item) => item.value > 0);

  return {
    activeUsers: metric(summaryReport.rows?.[0], 0),
    pages,
    events,
  };
}
