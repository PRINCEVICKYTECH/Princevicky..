import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { JOURNAL_ARTICLES, type JournalArticle } from '../data/studioData';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function JournalSection() {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null,
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeArticle ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeArticle]);

  return (
    <section
      id="blog"
      className="border-t border-[#E2ECFA] bg-gradient-to-b from-[#F4F8FF] to-white py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase">
            Studio Journal
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-[#0A1633] sm:text-4xl">
            Notes on design craft and web development.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {JOURNAL_ARTICLES.map((article, index) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE6F7] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-[0_16px_36px_rgba(11,34,107,0.07)]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#5A7099]">
                  <span className="font-semibold text-[#1D4ED8]">
                    {article.category}
                  </span>
                  <span className="font-mono tabular-nums">0{index + 1}</span>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight text-[#0A1633]">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#425475]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#EDF3FC] pt-4">
                <div className="flex items-center gap-2 text-xs text-[#5A7099]">
                  <span>{formatDate(article.date)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold whitespace-nowrap text-[#0B226B] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Read Essay
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061238]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <article className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCE6F7] bg-white p-7 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute top-6 right-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE6F7] bg-white text-[#0A1633] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-xs text-[#5A7099]">
              <span className="font-semibold text-[#1D4ED8]">
                {activeArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatDate(activeArticle.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h3
              id="article-modal-title"
              className="mt-3 pr-12 text-2xl font-bold leading-snug tracking-tight text-[#0A1633] sm:text-3xl"
            >
              {activeArticle.title}
            </h3>

            <div className="mt-6 space-y-4 border-t border-[#E6EEFA] pt-6 text-base leading-relaxed text-[#3B4E73]">
              {activeArticle.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
