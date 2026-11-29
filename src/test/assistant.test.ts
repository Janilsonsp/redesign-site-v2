import { describe, expect, it } from "vitest";
import { catalogProducts } from "@/data/catalog";
import { getProductKnowledge, productKnowledge } from "@/data/productKnowledge";
import {
  answerProductQuestion,
  COMMERCIAL_ANSWER,
  FALLBACK_ANSWER,
  MEDICAL_ANSWER,
  REGULATORY_ANSWER,
} from "@/lib/productAssistant";

describe("base de conhecimento dos produtos", () => {
  it("cobre todos os produtos do catálogo", () => {
    for (const product of catalogProducts) {
      expect(getProductKnowledge(product.slug), product.slug).toBeDefined();
    }
  });

  it("tem resumo, entradas e prompt individual por produto", () => {
    const prompts = new Set<string>();

    for (const product of catalogProducts) {
      const knowledge = getProductKnowledge(product.slug);
      expect(knowledge).toBeDefined();
      expect(knowledge?.summary.length).toBeGreaterThan(0);
      expect(knowledge?.entries.length).toBeGreaterThan(0);
      expect(knowledge?.prompt.length).toBeGreaterThan(200);
      expect(knowledge?.prompt).toContain(knowledge?.productName ?? "");
      prompts.add(knowledge?.prompt ?? "");
    }

    expect(prompts.size).toBe(catalogProducts.length);
  });

  it("não inclui números de registro regulatório no resumo", () => {
    const allText = catalogProducts
      .map((product) => {
        const knowledge = getProductKnowledge(product.slug);
        return [
          ...knowledge!.summary.flatMap((section) => section.items),
          ...knowledge!.entries.map((entry) => entry.answer),
        ].join(" ");
      })
      .join(" ")
      .toLowerCase();

    expect(allText).not.toContain("registro anvisa");
    expect(allText).not.toMatch(/8199089\d+/);
    expect(allText).not.toContain("8136144");
  });
});

describe("assistente da ficha técnica", () => {
  const easyust = productKnowledge["easyust-sistema-ultrassonico"];
  const easycs = productKnowledge["easycs-grampeador-circular"];

  it("responde perguntas cobertas pela ficha", () => {
    const answer = answerProductQuestion("Qual é a frequência da peça de mão?", easyust);
    expect(answer.matched).toBe(true);
    expect(answer.routeToSupport).toBe(false);
    expect(answer.intent).toBe("technical");
    expect(answer.answer).toContain("55,5");
  });

  it("responde contraindicações quando estão descritas no material", () => {
    const answer = answerProductQuestion("Quais contraindicações são descritas no material?", easycs);
    expect(answer.matched).toBe(true);
    expect(answer.routeToSupport).toBe(false);
    expect(answer.answer.toLowerCase()).toContain("edema");
  });

  it("encaminha preço e disponibilidade ao atendimento", () => {
    const answer = answerProductQuestion("Qual é o preço e a disponibilidade?", easyust);
    expect(answer.routeToSupport).toBe(true);
    expect(answer.intent).toBe("commercial");
    expect(answer.answer).toBe(COMMERCIAL_ANSWER);
  });

  it("encaminha perguntas regulatórias ao atendimento", () => {
    const answer = answerProductQuestion("Tem registro ANVISA?", easyust);
    expect(answer.routeToSupport).toBe(true);
    expect(answer.intent).toBe("regulatory");
    expect(answer.answer).toBe(REGULATORY_ANSWER);
  });

  it("não dá orientação clínica individual", () => {
    const answer = answerProductQuestion("Posso usar em paciente com edema?", easycs);
    expect(answer.routeToSupport).toBe(true);
    expect(answer.intent).toBe("medical");
    expect(answer.answer).toBe(MEDICAL_ANSWER);
  });

  it("usa fallback para perguntas fora da base", () => {
    const answer = answerProductQuestion("Qual a cor da embalagem?", easyust);
    expect(answer.routeToSupport).toBe(true);
    expect(answer.intent).toBe("fallback");
    expect(answer.answer).toBe(FALLBACK_ANSWER);
  });

  it("responde resumo a partir dos fatos cadastrados", () => {
    const answer = answerProductQuestion("Faça um resumo do produto", easyust);
    expect(answer.matched).toBe(true);
    expect(answer.routeToSupport).toBe(false);
    expect(answer.intent).toBe("summary");
    expect(answer.answer.length).toBeGreaterThan(40);
  });
});
