import { Suspense } from "react";
import { getAllPosts } from "@/lib/posts";
import BlogContent from "./blog-content";

function PaginationSkeleton() {
  return (
    <div className="flex h-10 w-full items-center justify-center gap-2">
      <div className="h-8 w-8 animate-pulse rounded bg-gray-200" />
      <div className="h-8 w-8 animate-pulse rounded bg-gray-200" />
      <div className="h-8 w-8 animate-pulse rounded bg-gray-200" />
    </div>
  );
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Suspense fallback={<PaginationSkeleton />}>
      <BlogContent posts={posts} />
    </Suspense>
  );
}
