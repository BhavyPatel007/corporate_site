import { cn } from "@/lib/utils";

interface GlassmorphismCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassmorphismCard({ children, className, hover = false, ...rest }: GlassmorphismCardProps) {
  return (
    <div
      {...rest}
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