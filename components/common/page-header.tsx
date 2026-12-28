import { DisplayHeading } from "./display-heading";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  prefix?: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  title,
  prefix,
  subtitle,
  className,
  children,
}: PageHeaderProps) {
  return (
    <div className={cn("mb-8 pt-8 text-center", className)}>
      <div className="mx-auto max-w-(--max-width) px-4 sm:px-6 lg:px-8">
        <DisplayHeading as="h1" prefix={prefix} accent={title} suffix="." />
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground leading-relaxed tracking-wide">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
