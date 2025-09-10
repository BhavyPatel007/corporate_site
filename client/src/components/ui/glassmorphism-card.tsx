import { cn } from "@/lib/utils";

interface GlassmorphismCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassmorphismCard({ children, className, hover = false }: GlassmorphismCardProps) {
  return (
    <div
      className={cn(
        "glassmorphism rounded-2xl",
        hover && "hover:bg-white/10 transition-all cursor-pointer group",
        className
      )}
    >
      {children}
    </div>
  );
}
