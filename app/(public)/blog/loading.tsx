import { BlogCardSkeleton } from "@/components/common/blog-card";
import { blogBatchSize } from "@/lib/content/blog";
import { BlogLayout } from "./_components/blog-layout";

export default function BlogLoading() {
  return (
    <BlogLayout>
      {Array.from({ length: blogBatchSize }, (_, i) => (
        <BlogCardSkeleton key={i} />
      ))}
    </BlogLayout>
  );
}
