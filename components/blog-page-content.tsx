"use client";

import { ListCard } from "@/components/list-card";
import { SearchableListPage } from "@/components/searchable-list-page";
import { formatLongDate } from "@/lib/format";
import type { BlogPost } from "@/lib/types/blog";

type BlogPageContentProps = {
  posts: BlogPost[];
};

export function BlogPageContent({ posts }: BlogPageContentProps) {
  return (
    <SearchableListPage
      items={posts}
      heading="Blog"
      searchLabel="blog"
      emptyMessage="No blog posts are available yet."
      noMatchMessage="No posts match your search."
      getKey={(post) => post.id}
      matchesQuery={(post, q) =>
        post.title.toLowerCase().includes(q) ||
        (post.excerpt?.toLowerCase().includes(q) ?? false) ||
        (formatLongDate(post.published_at)?.toLowerCase().includes(q) ?? false)
      }
      renderItem={(post) => (
        <ListCard
          href={`/blog/${post.slug}`}
          title={post.title}
          date={post.published_at}
          imageSrc={post.featured_image_url}
          // Covers with their title written in start at the left, where the words begin.
          imageClassName={
            post.cover_has_text
              ? "object-cover object-left transition duration-300 group-hover:scale-[1.02]"
              : undefined
          }
        />
      )}
    />
  );
}
