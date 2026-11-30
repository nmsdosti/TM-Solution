import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Link2,
  Search,
} from 'lucide-react';
import { BLOG_ARTICLES, BlogArticle } from '../data/blogData';
import { ResilientImage } from './ResilientImage';

interface BlogPageProps {
  activeArticleSlug?: string | null;
  onSelectArticle: (slug: string | null) => void;
  onRequestService: (serviceTitle: string) => void;
}

const BLOG_CATEGORIES = [
  'All Articles',
  'Vibration Analysis',
  'Laser Shaft Alignment',
  'Fan & Blower Balancing',
  'Oil Analysis',
  'Thermography',
  'Troubleshooting',
];

export function BlogPage({
  activeArticleSlug,
  onSelectArticle,
  onRequestService,
}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const activeArticle: BlogArticle | null = useMemo(() => {
    if (!activeArticleSlug) return null;
    return BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug) ?? null;
  }, [activeArticleSlug]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All Articles' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(0, 3);
  }, [activeArticle]);

  const handleCopyLink = (slug: string) => {
    const shareUrl = `${window.location.origin}/?page=blogs&article=${slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedSlug(slug);
    window.setTimeout(() => setCopiedSlug(null), 2200);
  };

  // Full Technical Article Reader View
  if (activeArticle) {
    return (
      <article className="pt-20 bg-white">
        {/* Article Dark Navy Header */}
        <header className="relative bg-[#071D36] text-white py-16 lg:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-engineering-grid opacity-55 pointer-events-none" aria-hidden="true" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#F5B51B] transition-colors mb-7 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Technical Insights</span>
            </button>

            {/* Unboxed editorial metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#F5B51B] font-medium mb-4">
              <span>{activeArticle.category}</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-slate-300">{activeArticle.readTime}</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <time dateTime={activeArticle.publishedIso} className="text-slate-300">
                {activeArticle.publishedDate}
              </time>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.08] text-white mb-6">
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-7">
              {activeArticle.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 text-xs text-slate-300">
              <span>By TM Industrial Solution Engineering Team</span>
              <button
                type="button"
                onClick={() => handleCopyLink(activeArticle.slug)}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#F5B51B] transition-colors cursor-pointer"
              >
                {copiedSlug === activeArticle.slug ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">Article Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Share Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Article Body Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Featured Industrial Photograph */}
          <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-[#071D36] mb-10">
            <ResilientImage
              src={activeArticle.image}
              alt={activeArticle.imageAlt}
              loading="eager"
              fallbackTitle={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Key Engineering Takeaways */}
          <div className="bg-[#F4F6F9] border border-slate-200 rounded-xl p-6 sm:p-8 mb-12">
            <h2 className="font-display font-bold text-lg text-[#071D36] uppercase tracking-wider mb-4">
              Key Engineering Takeaways
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700">
              {activeArticle.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#D4960B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Structured Technical Sections */}
          <div className="space-y-10">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071D36] tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-base text-slate-700 leading-[1.75]"
                  >
                    {para}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-3 pt-2">
                    {sec.bullets.map((item) => {
                      const [lead, ...rest] = item.split(':');
                      return (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#F5B51B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            {rest.length > 0 ? (
                              <>
                                <strong className="font-semibold text-[#071D36]">
                                  {lead}:
                                </strong>
                                {rest.join(':')}
                              </>
                            ) : (
                              item
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Topic Keywords Footer (Clean Unboxed Metadata) */}
          <div className="mt-12 pt-6 border-t border-slate-200 text-xs text-slate-500">
            <span className="font-semibold text-[#071D36] mr-2">Topics Covered:</span>
            {activeArticle.keywords.map((kw, idx) => (
              <span key={kw}>
                {idx > 0 && <span className="mx-2 text-slate-300" aria-hidden="true">/</span>}
                <span>{kw}</span>
              </span>
            ))}
          </div>

          {/* Contextual Service CTA */}
          <div className="mt-12 rounded-xl bg-[#071D36] text-white p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5B51B] mb-2">
                Need On-Site Field Support?
              </p>
              <h3 className="font-display font-bold text-2xl text-white mb-1.5">
                Schedule {activeArticle.relatedService} for Your Plant
              </h3>
              <p className="text-sm text-slate-300 max-w-xl">
                Connect with TM Industrial Solution for precision testing, actionable
                diagnostic reports, and permanent fault resolution.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRequestService(activeArticle.relatedService)}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F5B51B] text-[#071D36] font-display font-bold text-sm uppercase tracking-wider rounded-md hover:bg-[#E0A20F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Related Articles Strip */}
        <section className="bg-[#F4F6F9] border-t border-slate-200 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="font-display font-extrabold text-2xl text-[#071D36]">
                More Condition Monitoring Guides
              </h2>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#071D36] hover:text-[#D4960B] transition-colors cursor-pointer"
              >
                All Articles
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.slug}
                  onClick={() => {
                    onSelectArticle(rel.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#071D36]/35 transition-colors cursor-pointer group"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#071D36]">
                    <ResilientImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      fallbackTitle={rel.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#D4960B]">{rel.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071D36] group-hover:text-[#0C2A4D] leading-snug mb-3">
                      {rel.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-[#071D36] group-hover:text-[#D4960B]">
                      <span>Read Guide</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </article>
    );
  }

  // Main Blog Directory Index View
  return (
    <div className="pt-20">
      {/* Blogs Hero Banner */}
      <section className="relative bg-[#071D36] text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-60 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.16em] uppercase text-[#F5B51B] mb-4">
              Technical Knowledge Hub
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-white mb-6">
              CONDITION MONITORING{' '}
              <span className="text-[#F5B51B]">INSIGHTS &amp; BLOGS.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Practical engineering guides on FFT vibration analysis, precision laser shaft
              alignment, dynamic fan balancing, lubricant diagnostics, infrared thermography,
              and root cause troubleshooting for Indian industrial plants.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-44 h-2 tm-diagonal-accent" aria-hidden="true" />
      </section>

      {/* Filter & Search Toolbar */}
      <section className="bg-white border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter articles by topic">
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#071D36] text-white'
                      : 'bg-[#F4F6F9] text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Client-Side Search Box */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vibration, alignment, oil..."
              aria-label="Search condition monitoring articles"
              className="w-full pl-10 pr-4 py-2 text-sm rounded-md border border-slate-300 bg-white text-[#071D36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5B51B]"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-[#F4F6F9] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <h2 className="font-display font-bold text-xl text-[#071D36] mb-2">
                No Matching Articles Found
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Try clearing your search filter or selecting another technical topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Articles');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 bg-[#071D36] text-white text-xs font-display font-bold uppercase tracking-wider rounded-md hover:bg-[#0C2A4D] transition-colors cursor-pointer"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article, idx) => (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#071D36]/35 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(article.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B51B]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#071D36]">
                      <ResilientImage
                        src={article.image}
                        alt={article.imageAlt}
                        fallbackTitle={article.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 mb-3">
                        <span className="font-semibold text-[#D4960B]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.publishedIso}>{article.publishedDate}</time>
                      </div>

                      <h2 className="font-display font-bold text-xl text-[#071D36] group-hover:text-[#0C2A4D] leading-snug mb-3">
                        {article.title}
                      </h2>

                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {article.excerpt}
                      </p>

                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#071D36] group-hover:text-[#D4960B] transition-colors">
                          <span>Read Full Article</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
