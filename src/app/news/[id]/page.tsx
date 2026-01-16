import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { News } from "@/types/database";

interface PageProps {
  params: Promise<{ id: string }>;
}

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
}

function formatTime(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function getNewsById(id: string): Promise<News | null> {
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .eq("id", parseInt(id))
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

async function getRelatedNews(currentId: number): Promise<News[]> {
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .neq("id", currentId)
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) {
    return [];
  }

  return data || [];
}

export const revalidate = 60;

export default async function NewsDetailPage({ params }: PageProps) {
  const { id } = await params;
  const news = await getNewsById(id);

  if (!news) {
    notFound();
  }

  const relatedNews = await getRelatedNews(news.id);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
              <span className="text-background font-bold text-sm">T</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">
              TECH<span className="text-accent">PULSE</span>
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to list
          </Link>
        </div>
      </header>

      {/* Article Content */}
      <main className="pt-16">
        <article className="max-w-4xl mx-auto px-6 py-16 md:py-24">
          {/* Article Header */}
          <header className="mb-12 animate-fade-in-up stagger-1">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
                IT News
              </span>
              <span className="text-sm text-muted">
                {formatDate(news.created_at)}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-8">
              {news.title}
            </h1>

            <div className="flex items-center gap-6 pb-8 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-border">
                  <span className="text-sm font-semibold text-accent">
                    {news.writer.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm">{news.writer}</p>
                  <p className="text-xs text-muted">{formatTime(news.created_at)}</p>
                </div>
              </div>

              <span className="w-px h-8 bg-border" />

              <div className="flex items-center gap-4 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {news.read_count.toLocaleString()} views
                </span>
              </div>
            </div>
          </header>

          {/* Article Body */}
          <div className="animate-fade-in-up stagger-2">
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90 whitespace-pre-wrap">
                {news.contents}
              </p>
            </div>

            {/* Article Meta */}
            {news.updated_at !== news.created_at && (
              <p className="mt-12 pt-6 border-t border-border text-sm text-muted">
                Last updated: {formatDate(news.updated_at)} {formatTime(news.updated_at)}
              </p>
            )}
          </div>

          {/* Share & Actions */}
          <div className="mt-12 pt-8 border-t border-border animate-fade-in-up stagger-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted mr-4">Share</span>
                <button className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-card-hover hover:border-accent/50 transition-all">
                  <svg className="w-4 h-4 text-muted" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </button>
                <button className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-card-hover hover:border-accent/50 transition-all">
                  <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
              </div>
              <Link
                href="/"
                className="flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors"
              >
                Back to all articles
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {relatedNews.length > 0 && (
          <section className="border-t border-border">
            <div className="max-w-7xl mx-auto px-6 py-16">
              <h2 className="text-2xl font-bold tracking-tight mb-12 animate-fade-in-up stagger-4">
                Related Articles
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedNews.map((article, index) => (
                  <Link
                    key={article.id}
                    href={`/news/${article.id}`}
                    className={`news-card group relative bg-card rounded-xl p-6 border border-border overflow-hidden animate-fade-in-up stagger-${index + 5}`}
                  >
                    <div className="card-accent absolute top-0 left-0 h-0.5 w-0 bg-accent transition-all duration-500" />

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-medium text-accent">{article.writer}</span>
                    </div>

                    <h3 className="text-lg font-semibold leading-snug group-hover:text-accent transition-colors duration-300 line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="border-t border-border">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-accent rounded-sm flex items-center justify-center">
                  <span className="text-background font-bold text-xs">T</span>
                </div>
                <span className="text-sm text-muted">
                  TECH<span className="text-accent">PULSE</span> &copy; 2026
                </span>
              </div>
              <p className="text-xs text-muted">
                IT News & Tech Trends
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
