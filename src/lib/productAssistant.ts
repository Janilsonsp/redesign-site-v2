import type { KnowledgeEntry, ProductKnowledge } from "@/data/productKnowledge";

export type AssistantIntent =
  | "summary"
  | "technical"
  | "commercial"
  | "regulatory"
  | "medical"
  | "fallback";

export interface AssistantAnswer {
  answer: string;
  matched: boolean;
  routeToSupport: boolean;
  intent: AssistantIntent;
  entryId?: string;
}

const COMMERCIAL_TERMS = [
  "preco",
  "preço",
  "valor",
  "quanto custa",
  "comprar",
  "compra",
  "orcamento",
  "orçamento",
  "cotacao",
  "cotação",
  "estoque",
  "disponibilidade",
  "disponivel",
  "disponível",
  "prazo",
  "entrega",
  "frete",
  "pagamento",
  "condicoes comerciais",
  "condições comerciais",
  "nota fiscal",
  "garantia",
];

const REGULATORY_TERMS = [
  "anvisa",
  "registro",
  "certificacao",
  "certificação",
  "iso",
  "fda",
  "ce mark",
  "marca ce",
  "homologacao",
  "homologação",
  "regulatorio",
  "regulatório",
];

const MEDICAL_ADVICE_TERMS = [
  "posso usar",
  "é seguro",
  "e seguro",
  "devo usar",
  "melhor para",
  "indicado para paciente",
  "em paciente",
  "no paciente",
  "tratamento",
  "diagnostico",
  "diagnóstico",
  "complicacao",
  "complicação",
  "risco",
  "contraindicado em",
  "contraindicacao em",
  "contraindicação em",
];

const STOPWORDS = new Set([
  "a",
  "o",
  "as",
  "os",
  "de",
  "da",
  "do",
  "das",
  "dos",
  "e",
  "ou",
  "para",
  "por",
  "com",
  "sem",
  "um",
  "uma",
  "uns",
  "umas",
  "que",
  "qual",
  "quais",
  "como",
  "onde",
  "quando",
  "porque",
  "sobre",
  "tem",
  "ter",
  "ha",
  "há",
  "ser",
  "sao",
  "são",
  "me",
  "se",
  "no",
  "na",
  "nos",
  "nas",
  "ao",
  "aos",
  "à",
  "às",
]);

export const COMMERCIAL_ANSWER =
  "Não tenho informações de preço, estoque, prazo ou condições comerciais nesta ficha. Fale com o atendimento pelo WhatsApp para receber uma resposta atualizada.";
export const REGULATORY_ANSWER =
  "Não trato de registros, certificações ou requisitos regulatórios nesta ficha. Para essas informações, fale com o atendimento técnico pelo WhatsApp.";
export const MEDICAL_ANSWER =
  "Não posso orientar sobre uso clínico individual, diagnóstico ou conduta. A decisão é do cirurgião responsável. Para dúvidas técnicas sobre o produto, fale com o atendimento especializado.";
export const FALLBACK_ANSWER =
  "Não encontrei essa informação na ficha técnica deste produto. Para uma resposta segura, fale com o atendimento técnico pelo WhatsApp.";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(value: string) {
  return normalize(value)
    .split(" ")
    .filter((token) => token.length > 2 && !STOPWORDS.has(token));
}

function includesAny(normalized: string, terms: string[]) {
  return terms.some((term) => normalized.includes(normalize(term)));
}

function summaryAnswer(knowledge: ProductKnowledge) {
  const sections = knowledge.summary.slice(0, 3).map((section) => {
    const items = section.items.slice(0, 3).join(" ");
    return `${section.title}: ${items}`;
  });

  return `Resumo da ficha técnica: ${sections.join(" ")}`;
}

function scoreEntry(entry: KnowledgeEntry, normalized: string, tokens: string[]) {
  const keywordHits = entry.keywords.filter((keyword) =>
    normalized.includes(normalize(keyword)),
  ).length;
  const questionTokens = tokenize(entry.question);
  const overlap = questionTokens.filter((token) => tokens.includes(token)).length;
  const score = keywordHits * 4 + overlap * 2;

  return { score, keywordHits, overlap };
}

export function answerProductQuestion(
  question: string,
  knowledge: ProductKnowledge,
): AssistantAnswer {
  const normalized = normalize(question);
  const tokens = tokenize(question);

  if (!normalized) {
    return {
      answer: FALLBACK_ANSWER,
      matched: false,
      routeToSupport: true,
      intent: "fallback",
    };
  }

  if (includesAny(normalized, COMMERCIAL_TERMS)) {
    return {
      answer: COMMERCIAL_ANSWER,
      matched: false,
      routeToSupport: true,
      intent: "commercial",
    };
  }

  if (includesAny(normalized, REGULATORY_TERMS)) {
    return {
      answer: REGULATORY_ANSWER,
      matched: false,
      routeToSupport: true,
      intent: "regulatory",
    };
  }

  if (includesAny(normalized, MEDICAL_ADVICE_TERMS)) {
    return {
      answer: MEDICAL_ANSWER,
      matched: false,
      routeToSupport: true,
      intent: "medical",
    };
  }

  if (/(resumo|resuma|ficha tecnica|ficha completa)/.test(normalized)) {
    return {
      answer: summaryAnswer(knowledge),
      matched: true,
      routeToSupport: false,
      intent: "summary",
    };
  }

  let best: { entry: KnowledgeEntry; score: number; keywordHits: number; overlap: number } | null =
    null;

  for (const entry of knowledge.entries) {
    const result = scoreEntry(entry, normalized, tokens);
    if (!best || result.score > best.score) {
      best = { entry, ...result };
    }
  }

  if (best && (best.score >= 4 || best.keywordHits >= 2 || (best.overlap >= 2 && best.keywordHits >= 1))) {
    return {
      answer: best.entry.answer,
      matched: true,
      routeToSupport: false,
      intent: "technical",
      entryId: best.entry.id,
    };
  }

  return {
    answer: FALLBACK_ANSWER,
    matched: false,
    routeToSupport: true,
    intent: "fallback",
  };
}
