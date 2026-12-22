import type { ReactNode } from "react";
import { PageHeader } from "@/components/common/page-header";
import { blogContent } from "@/lib/content/blog";

export function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageHeader
        title={blogContent.title}
        subtitle={blogContent.subtitle}
        prefix={blogContent.prefix}
      />
      <div className="mx-auto grid max-w-(--max-width) gap-5 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        {children}
      </div>
    </>
  );
}
