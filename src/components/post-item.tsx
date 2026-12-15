import { Calendar } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { Tag } from "./tag";

interface PostItemProps {
  slug: string;
  title: string;
  description?: string;
  date: string;
  tags?: Array<string>;
}

export function PostItem({
  slug,
  title,
  description,
  date,
  tags,
}: PostItemProps) {
  return (
    <article className="border-border hover:bg-muted/30 -mx-4 flex max-w-full flex-col gap-3 overflow-hidden rounded-lg border-b px-4 py-6 transition-all duration-300 hover:shadow-sm sm:mx-0">
      <h2 className="hover:text-primary text-2xl leading-snug font-bold break-words transition-colors duration-300 sm:text-3xl">
        <Link href={`/${slug}`} className="block">
          {title}
        </Link>
      </h2>

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag tag={tag} key={tag} />
          ))}
        </div>
      )}

      {description && (
        <p className="text-muted-foreground text-base leading-relaxed break-words sm:text-lg">
          {description}
        </p>
      )}

      <div className="text-muted-foreground flex items-center gap-2 text-sm">
        <Calendar className="h-4 w-4" />
        <time dateTime={date}>{formatDate(date)}</time>
      </div>
    </article>
  );
}
