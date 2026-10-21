export const ALLOWED_EMAIL_DOMAIN = (process.env.ALLOWED_EMAIL_DOMAIN || "c3surgicalmarket.com.br")
  .replace(/^@/, "")
  .toLowerCase();

export function authConfigured() {
  return Boolean(process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);
}

export function gaConfigured() {
  return Boolean(
    process.env.GA4_PROPERTY_ID &&
      process.env.GA_SERVICE_ACCOUNT_EMAIL &&
      process.env.GA_SERVICE_ACCOUNT_PRIVATE_KEY,
  );
}

export function missingGaEnv() {
  const entries: [string, string][] = [
    ["GA4_PROPERTY_ID", "GA4_PROPERTY_ID"],
    ["GA_SERVICE_ACCOUNT_EMAIL", "GA_SERVICE_ACCOUNT_EMAIL"],
    ["GA_SERVICE_ACCOUNT_PRIVATE_KEY", "GA_SERVICE_ACCOUNT_PRIVATE_KEY"],
  ];

  return entries.filter(([key]) => !process.env[key]).map(([, label]) => label);
}

export function missingAuthEnv() {
  const entries: [string, string][] = [
    ["AUTH_SECRET", "AUTH_SECRET"],
    ["AUTH_GOOGLE_ID", "AUTH_GOOGLE_ID"],
    ["AUTH_GOOGLE_SECRET", "AUTH_GOOGLE_SECRET"],
  ];

  return entries.filter(([key]) => !process.env[key]).map(([, label]) => label);
}
