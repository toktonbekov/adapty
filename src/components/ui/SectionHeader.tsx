import { cn } from "../../lib/utils";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  centered?: boolean;
}

export function SectionHeader({
  children,
  className,
  centered = true,
  ...props
}: SectionHeaderProps) {
  return (
    <h2
      className={cn(
        "mb-12 text-[28px] font-semibold leading-tight text-gray-900 sm:text-[36px]",
        centered && "text-center",
        className
      )}
      style={{ fontFamily: "'Gilroy', sans-serif" }}
      {...props}
    >
      {children}
    </h2>
  );
}
