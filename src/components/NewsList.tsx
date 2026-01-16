"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { News } from "@/types/database";
import AddNewsModal from "./AddNewsModal";

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatReadCount(count: number) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

interface NewsListProps {
  initialNews: News[];
}

export default function NewsList({ initialNews }: NewsListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  const [featured, ...rest] = initialNews;

  const handleSuccess = () => {
    router.refresh();
  };

  return (
    <>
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
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
              <span className="text-foreground font-medium">Latest</span>
              <span className="hover:text-foreground transition-colors cursor-pointer">Tech</span>
              <span className="hover:text-foreground transition-colors cursor-pointer">AI</span>
              <span className="hover:text-foreground transition-colors cursor-pointer">Dev</span>
            </nav>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-accent text-background text-sm font-semibold rounded-lg hover:bg-accent/90 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">새 기사</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section with Featured Article */}
        {featured && (
          <section className="relative border-b border-border">
            <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
              <div className="animate-fade-in-up stagger-1">
                <span className="inline-block px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full mb-6">
                  Featured
                </span>
              </div>
              <Link href={`/news/${featured.id}`} className="group block">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6 animate-fade-in-up stagger-2 group-hover:text-accent transition-colors duration-300">
                  {featured.title}
                </h1>
                <p className="text-lg md:text-xl text-muted max-w-3xl leading-relaxed mb-8 animate-fade-in-up stagger-3">
                  {featured.contents}
                </p>
                <div className="flex items-center gap-6 text-sm text-muted animate-fade-in-up stagger-4">
                  <span className="font-medium text-foreground">{featured.writer}</span>
                  <span className="w-1 h-1 bg-border rounded-full" />
                  <span>{formatDate(featured.created_at)}</span>
                  <span className="w-1 h-1 bg-border rounded-full" />
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {formatReadCount(featured.read_count)}
                  </span>
                </div>
              </Link>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
          </section>
        )}

        {/* News Grid */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-12 animate-fade-in-up stagger-5">
            <h2 className="text-2xl font-bold tracking-tight">Latest News</h2>
            <div className="h-px flex-1 mx-8 bg-gradient-to-r from-border to-transparent" />
            <span className="text-sm text-muted">{rest.length} articles</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((article, index) => (
              <Link
                key={article.id}
                href={`/news/${article.id}`}
                className={`news-card group relative bg-card rounded-xl p-6 border border-border overflow-hidden animate-fade-in-up stagger-${Math.min(index + 6, 10)}`}
              >
                <div className="card-accent absolute top-0 left-0 h-0.5 w-0 bg-accent transition-all duration-500" />

                <div className="relative">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-medium text-accent">{article.writer}</span>
                    <span className="text-xs text-muted">{formatDate(article.created_at)}</span>
                  </div>

                  <h3 className="text-lg font-semibold leading-snug mb-3 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-4">
                    {article.contents}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {formatReadCount(article.read_count)}
                    </span>
                    <span className="text-xs font-medium text-muted group-hover:text-accent transition-colors flex items-center gap-1">
                      Read more
                      <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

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

      {/* Modal */}
      <AddNewsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </>
  );
}
