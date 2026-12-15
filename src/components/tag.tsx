import { badgeVariants } from "./ui/badge";

interface TagProps {
  tag: string;
  current?: boolean;
  count?: number;
}
export function Tag({ tag, current, count }: TagProps) {
  return (
    <div
      className={badgeVariants({
        variant: current ? "default" : "secondary",
        className: "rounded-md no-underline",
      })}
    >
      {tag} {count ? `(${count})` : null}
    </div>
  );
}
