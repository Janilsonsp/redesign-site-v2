import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

const SectionHeading = ({
  eyebrow,
  title,
  lead,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) => (
  <div
    className={cn(
      "max-w-2xl",
      align === "center" && "mx-auto text-center",
      className,
    )}
  >
    {eyebrow && (
      <p className={cn("mb-3", light ? "eyebrow-light" : "eyebrow")}>{eyebrow}</p>
    )}
    <h2 className={cn("section-title", light && "text-white")}>{title}</h2>
    {lead && (
      <p className={cn("section-lead mt-4", light && "text-white/70")}>{lead}</p>
    )}
  </div>
);

export default SectionHeading;
