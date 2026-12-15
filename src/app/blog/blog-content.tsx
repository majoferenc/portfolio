"use client";

import { QueryPagination } from "@/components/query-pagination";
import { sortPosts } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Post } from "@/lib/posts";

import { formatDate } from "@/lib/utils";
const POSTS_PER_PAGE = 6;

interface BlogContentProps {
  posts: Post[];
}

export default function BlogContent({ posts }: BlogContentProps) {
  const sortedPosts = sortPosts(posts.filter((post: Post) => post.published));
  const totalPages = Math.ceil(sortedPosts.length / POSTS_PER_PAGE);
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")?.toString()) || 1;

  const displayPosts = sortedPosts.slice(
    POSTS_PER_PAGE * (currentPage - 1),
    POSTS_PER_PAGE * currentPage,
  );

  return (
    <div className="relative">
      <div className="0 relative z-10 mx-auto h-full max-w-4xl px-2 lg:py-2">
        <div className="flex flex-col items-start gap-4 md:flex-row md:justify-between md:gap-8">
          <div className="flex-1 space-y-4 py-20">
            <h1 className="text-glow-white mt-10 ml-10 inline-block text-4xl font-black sm:mt-2 lg:text-5xl">
              TechTalk Blog
            </h1>
            <p className="text-muted-foreground ml-10 text-xl">
              Lets talk about trends in IT
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3">
          <section className="px-6 pb-20">
            <div className="mx-auto max-w-7xl">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {displayPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="blog-card group"
                  >
                    <div className="relative">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={400}
                        height={200}
                        className="blog-card-image"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="rounded-full bg-yellow-600 px-3 py-1 text-sm font-medium text-white">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h2 className="mb-3 line-clamp-3 text-xl font-semibold transition-colors group-hover:text-yellow-400">
                        {post.title}
                      </h2>

                      <p className="mb-4 line-clamp-2 leading-relaxed">
                        {post.description}
                      </p>

                      <div className="flex flex-col gap-2">
                        <p className="text-sm">
                          <time dateTime={post.date}>
                            {formatDate(post.date)}
                          </time>
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <QueryPagination totalPages={totalPages} className="mt-4" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
