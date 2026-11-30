import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPaginatedPosts } from "@/lib/blog";
import BlogListing, { BLOG_PER_PAGE } from "../../BlogListing";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://freeplayarena.com";

export const dynamicParams = false;

export function generateStaticParams() {
  const { totalPages } = getPaginatedPosts(1, BLOG_PER_PAGE);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Game Guides & Articles — Page ${page} | FreePlayArena Blog`,
    description: `Page ${page} of FreePlayArena's game guides, tips, and best-of roundups for free online games.`,
    alternates: { canonical: `${BASE_URL}/blog/page/${page}` },
  };
}

export default async function BlogPagedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const page = Number((await params).page);
  if (!Number.isInteger(page) || page < 2) notFound();
  return <BlogListing page={page} />;
}
