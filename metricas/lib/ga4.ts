import { JWT } from "google-auth-library";

const ANALYTICS_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const API_BASE = "https://analyticsdata.googleapis.com/v1beta";

type DimensionValue = { value?: string | null };
type MetricValue = { value?: string | null };

export type GaRow = {
  dimensionValues?: DimensionValue[] | null;
  metricValues?: MetricValue[] | null;
};

export type GaReport = {
  rows?: GaRow[] | null;
  totals?: GaRow[] | null;
  rowCount?: number;
};

type Dimension = { name: string };
type Metric = { name: string; alias?: string };
type OrderBy = {
  metric?: { metricName: string };
  dimension?: { dimensionName: string };
  desc?: boolean;
};
type DimensionFilter = {
  filter: {
    fieldName: string;
    inListFilter?: { values: string[]; caseSensitive?: boolean };
    stringFilter?: { matchType: "EXACT" | "CONTAINS" | "BEGINS_WITH"; value: string; caseSensitive?: boolean };
  };
};

export type ReportRequest = {
  dateRanges: { startDate: string; endDate: string }[];
  dimensions?: Dimension[];
  metrics: Metric[];
  limit?: number;
  orderBys?: OrderBy[];
  dimensionFilter?: DimensionFilter;
};

export type RealtimeRequest = {
  dimensions?: Dimension[];
  metrics: Metric[];
  limit?: number;
  orderBys?: OrderBy[];
};

let client: JWT | null = null;

function getPropertyId() {
  const propertyId = process.env.GA4_PROPERTY_ID;
  if (!propertyId) {
    throw new Error("GA4_PROPERTY_ID não configurado");
  }
  return propertyId;
}

function getClient() {
  const email = process.env.GA_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GA_SERVICE_ACCOUNT_PRIVATE_KEY;

  if (!email || !privateKey) {
    throw new Error("Credenciais da service account do GA4 não configuradas");
  }

  if (!client) {
    client = new JWT({
      email,
      key: privateKey.replace(/\\n/g, "\n"),
      scopes: [ANALYTICS_SCOPE],
    });
  }

  return client;
}

async function requestReport<T>(endpoint: "runReport" | "runRealtimeReport", body: unknown) {
  const propertyId = getPropertyId();
  const auth = getClient();

  const response = await auth.request<T>({
    url: `${API_BASE}/properties/${encodeURIComponent(propertyId)}:${endpoint}`,
    method: "POST",
    data: body,
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
}

export function runReport(body: ReportRequest) {
  return requestReport<GaReport>("runReport", body);
}

export function runRealtimeReport(body: RealtimeRequest) {
  return requestReport<GaReport>("runRealtimeReport", body);
}
