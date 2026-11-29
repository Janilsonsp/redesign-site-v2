import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, MessageCircle, Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Product } from "@/data/products";
import { getProductKnowledge } from "@/data/productKnowledge";
import { answerProductQuestion, type AssistantAnswer } from "@/lib/productAssistant";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

interface TechnicalSheetDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  answer?: AssistantAnswer;
  question?: string;
}

const TechnicalSheetDialog = ({
  product,
  open,
  onOpenChange,
}: TechnicalSheetDialogProps) => {
  const knowledge = getProductKnowledge(product.slug);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = useMemo(
    () => knowledge?.entries.filter((entry) => entry.suggested).slice(0, 4) ?? [],
    [knowledge],
  );

  useEffect(() => {
    if (!open || !knowledge) return;

    trackEvent("technical_sheet_open", {
      product_id: product.id,
      product_name: product.name,
      product_category: product.category,
    });
  }, [open, knowledge, product]);

  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [messages, open]);

  const ask = (text: string) => {
    if (!knowledge) return;

    const trimmed = text.trim();
    if (!trimmed) return;

    const answer = answerProductQuestion(trimmed, knowledge);
    setMessages((current) => [
      ...current,
      { role: "user", text: trimmed },
      { role: "assistant", text: answer.answer, answer, question: trimmed },
    ]);
    setQuestion("");

    trackEvent("technical_sheet_question", {
      product_id: product.id,
      product_name: product.name,
      product_category: product.category,
      matched: answer.matched,
      intent: answer.intent,
      question_length: trimmed.length,
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(question);
  };

  if (!knowledge) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="z-[90] flex max-h-[92vh] w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden rounded-lg p-0 sm:max-w-3xl">
        <DialogHeader className="shrink-0 border-b border-border bg-paper px-6 py-5 pr-12">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold">
            Ficha técnica
          </p>
          <DialogTitle className="mt-1 text-xl leading-tight text-foreground md:text-2xl">
            {product.name}
          </DialogTitle>
          <DialogDescription className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {knowledge.sourceNote} Respostas baseadas no resumo técnico disponível. Não
            substituem as instruções de uso, o treinamento ou a avaliação do cirurgião.
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">
          {knowledge.limited && (
            <div className="mb-6 rounded-md border border-gold/30 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-foreground">
              Esta é uma ficha resumida. Para especificações completas, medidas e modo de
              uso, fale com o atendimento técnico.
            </div>
          )}

          <div className="space-y-6">
            {knowledge.summary.map((section) => (
              <section key={section.title}>
                <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
                <ul className="mt-2 space-y-1.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <h3 className="text-sm font-semibold text-foreground">
              Pergunte sobre este produto
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              O assistente responde com base na ficha técnica. Se a informação não estiver
              na base, você é encaminhado ao atendimento técnico pelo WhatsApp.
            </p>

            {suggestedQuestions.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestedQuestions.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => ask(entry.question)}
                    className="rounded-md border border-border bg-white px-3 py-1.5 text-left text-xs font-medium text-muted-foreground transition-colors hover:border-gold/50 hover:text-foreground"
                  >
                    {entry.question}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 space-y-3" aria-live="polite">
              {messages.length === 0 && (
                <div className="rounded-md border border-border bg-paper px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                  Faça uma pergunta sobre características, indicações ou especificações do
                  produto. A resposta será baseada na ficha técnica.
                </div>
              )}

              {messages.map((message, index) => {
                const supportMessage = message.question
                  ? `Olá! Estou vendo a ficha técnica do produto ${product.name} e tenho uma dúvida: "${message.question}"`
                  : `Olá! Gostaria de falar com o atendimento técnico sobre o produto ${product.name}.`;

                return (
                  <div
                    key={`${message.role}-${index}`}
                    className={cn(
                      "max-w-[92%] rounded-md px-4 py-3 text-sm leading-relaxed",
                      message.role === "user"
                        ? "ml-auto bg-navy-950 text-white"
                        : "bg-paper text-foreground",
                    )}
                  >
                    {message.text}
                    {message.answer?.routeToSupport && (
                      <div className="mt-3">
                        <a
                          href={whatsappLink(supportMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent("technical_sheet_support", {
                              product_id: product.id,
                              product_name: product.name,
                              intent: message.answer?.intent,
                            })
                          }
                          className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-[#25D366] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#20BA5A]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                          Falar com atendimento técnico
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="shrink-0 border-t border-border bg-white px-4 py-3 sm:px-6"
        >
          <div className="flex items-end gap-2">
            <label className="sr-only" htmlFor={`question-${product.slug}`}>
              Digite sua pergunta sobre o produto
            </label>
            <input
              id={`question-${product.slug}`}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Digite sua pergunta sobre o produto"
              autoComplete="off"
              className="h-11 min-w-0 flex-1 rounded-md border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-navy-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-50"
              disabled={!question.trim()}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Perguntar</span>
              <span className="sr-only sm:hidden">Perguntar</span>
            </button>
          </div>
          <p className="mt-2 text-[0.68rem] leading-relaxed text-muted-foreground">
            Respostas técnicas resumidas. Para casos específicos, fale com o atendimento
            pelo WhatsApp (11) 98510-9056.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TechnicalSheetDialog;
