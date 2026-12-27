import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { blogArticles, getBlogArticleBySlug } from "@/data/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return { title: "مقاله پیدا نشد | کالاچی" };
  }

  return {
    title: `${article.title} | وبلاگ کالاچی`,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]"
      >
        <ArrowRight size={18} />
        بازگشت به وبلاگ
      </Link>

      <article className="space-y-6">
        <header className="space-y-4">
          <span className="inline-block rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-medium text-[var(--primary)]">
            {article.category}
          </span>

          <h1 className="text-2xl font-bold leading-10 text-[var(--foreground)] sm:text-3xl">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--muted-foreground)]">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={15} />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={15} />
              {article.readTime} مطالعه
            </span>
          </div>
        </header>

        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <p className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 text-sm leading-8 text-[var(--muted-foreground)]">
          {article.excerpt}
        </p>

        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-lg font-bold text-[var(--foreground)]">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-8 text-[var(--muted-foreground)]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-75"
          >
            <ArrowRight size={16} />
            مشاهده سایر مقالات
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            رفتن به فروشگاه
          </Link>
        </footer>
      </article>
    </main>
  );
}
