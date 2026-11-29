import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  loading?: "eager" | "lazy";
}

const Logo = ({ className, loading = "eager" }: LogoProps) => (
  <img
    src="/brand/logo-c3.png"
    alt="C3 Surgical Market"
    width={480}
    height={148}
    loading={loading}
    decoding="async"
    className={cn("h-10 w-auto md:h-12", className)}
  />
);

export default Logo;
