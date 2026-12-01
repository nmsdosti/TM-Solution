import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BLOG_ARTICLES } from './data/blogData';
import { CONTACT_INFO, PageRoute } from './data/siteData';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar, NavKey } from './components/Navbar';
import { ServicesPage } from './components/ServicesPage';
import { useSeo } from './hooks/useSeo';

function parseRouteFromUrl(): { page: PageRoute; articleSlug: string | null } {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  // Support clean SEO paths (/about, /services, /blogs, /blogs/:slug, /contact)
  if (pathname === '/about') return { page: 'about', articleSlug: null };
  if (pathname === '/services') return { page: 'services', articleSlug: null };
  if (pathname === '/contact') return { page: 'contact', articleSlug: null };
  if (pathname === '/blogs') {
    return { page: 'blogs', articleSlug: params.get('article') };
  }
  if (pathname.startsWith('/blogs/')) {
    const slug = pathname.slice('/blogs/'.length);
    return { page: 'blogs', articleSlug: slug || null };
  }

  // Backward-compatible query parameter routing (/?page=blogs&article=...)
  const rawPage = params.get('page');
  const article = params.get('article');
  const validPages: PageRoute[] = ['home', 'about', 'services', 'blogs', 'contact'];
  const page: PageRoute =
    rawPage && validPages.includes(rawPage as PageRoute)
      ? (rawPage as PageRoute)
      : 'home';
  return {
    page,
    articleSlug: page === 'blogs' ? article : null,
  };
}

function syncBrowserUrl(page: PageRoute, articleSlug?: string | null) {
  let nextPath = '/';
  if (page === 'about') nextPath = '/about';
  else if (page === 'services') nextPath = '/services';
  else if (page === 'contact') nextPath = '/contact';
  else if (page === 'blogs') {
    nextPath = articleSlug ? `/blogs/${articleSlug}` : '/blogs';
  }

  window.history.pushState({ page, articleSlug: articleSlug || null }, '', nextPath);
}

export default function App() {
  const initialRoute = useMemo(() => parseRouteFromUrl(), []);
  const [page, setPage] = useState<PageRoute>(initialRoute.page);
  const [activeNav, setActiveNav] = useState<NavKey>(initialRoute.page);
  const [focusServiceId, setFocusServiceId] = useState<string | null>(null);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(
    initialRoute.articleSlug
  );
  const [prefillService, setPrefillService] = useState<string | null>(null);
  const [pendingHomeSection, setPendingHomeSection] = useState<'industries' | 'faq' | null>(
    null
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromUrl();
      setPage(next.page);
      setActiveNav(next.page);
      setActiveArticleSlug(next.articleSlug);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Compute dynamic SEO metadata & Schema.org JSON-LD per active page or blog article
  const activeArticle = useMemo(
    () =>
      page === 'blogs' && activeArticleSlug
        ? BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug) ?? null
        : null,
    [page, activeArticleSlug]
  );

  const seoPayload = useMemo(() => {
    if (activeArticle) {
      const shortOgTitle =
        activeArticle.title.length > 56
          ? `${activeArticle.category} Guide | TM Industrial Solution`
          : activeArticle.title;
      const shortOgDescription =
        activeArticle.excerpt.length > 98
          ? `${activeArticle.excerpt.slice(0, 95).trimEnd()}...`
          : activeArticle.excerpt;

      return {
        title: activeArticle.seoTitle,
        ogTitle: shortOgTitle,
        description: activeArticle.metaDescription,
        ogDescription: shortOgDescription,
        canonicalPath: `/blogs/${activeArticle.slug}`,
        ogType: 'article' as const,
        ogImage: activeArticle.image,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: activeArticle.title,
              description: activeArticle.metaDescription,
              datePublished: activeArticle.publishedIso,
              dateModified: activeArticle.publishedIso,
              keywords: activeArticle.keywords.join(', '),
              articleSection: activeArticle.category,
              author: {
                '@type': 'Organization',
                name: CONTACT_INFO.companyName,
                url: CONTACT_INFO.websiteHref,
              },
              publisher: {
                '@type': 'Organization',
                name: CONTACT_INFO.companyName,
                url: CONTACT_INFO.websiteHref,
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': `${CONTACT_INFO.websiteHref}/blogs/${activeArticle.slug}`,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${CONTACT_INFO.websiteHref}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Blogs & Insights',
                  item: `${CONTACT_INFO.websiteHref}/blogs`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: activeArticle.title,
                },
              ],
            },
          ],
        },
      };
    }

    switch (page) {
      case 'about':
        return {
          title: 'About Us | TM Industrial Solution',
          ogTitle: 'About Us | TM Industrial Solution',
          description:
            'Learn about TM Industrial Solution: our mission, vision, and four-stage reliability engineering approach serving industrial facilities across India.',
          ogDescription:
            'Industrial condition monitoring and reliability engineering serving plants across India.',
          canonicalPath: '/about',
          ogType: 'website' as const,
          ogImage: '/og.jpg',
          jsonLd: null,
        };
      case 'services':
        return {
          title: 'Condition Monitoring Services | TM Industrial Solution',
          ogTitle: 'Condition Monitoring Services | TM Industrial Solution',
          description:
            'Explore all six condition monitoring services: FFT vibration analysis, laser shaft alignment, oil analysis, fan balancing, thermography & troubleshooting.',
          ogDescription:
            'Vibration analysis, laser alignment, oil analysis, fan balancing, thermography & RCFA.',
          canonicalPath: '/services',
          ogType: 'website' as const,
          ogImage: '/og.jpg',
          jsonLd: null,
        };
      case 'blogs':
        return {
          title: 'Condition Monitoring Blogs | TM Industrial Solution',
          ogTitle: 'Condition Monitoring Blogs | TM Industrial Solution',
          description:
            'Read expert industrial guides on FFT vibration analysis, laser shaft alignment, dynamic fan balancing, oil analysis, thermography & root cause troubleshooting.',
          ogDescription:
            'Practical engineering guides on vibration analysis, alignment, balancing & oil testing.',
          canonicalPath: '/blogs',
          ogType: 'website' as const,
          ogImage: '/og.jpg',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'TM Industrial Solution Technical Insights',
            description:
              'Industrial condition monitoring, predictive maintenance, and reliability engineering articles.',
            url: `${CONTACT_INFO.websiteHref}/blogs`,
            publisher: {
              '@type': 'Organization',
              name: CONTACT_INFO.companyName,
            },
          },
        };
      case 'contact':
        return {
          title: 'Contact Us | TM Industrial Solution',
          ogTitle: 'Contact Us | TM Industrial Solution',
          description:
            'Contact Rinkesh Patel at +91 9106616179 or services@tmsolution.in for vibration analysis, laser alignment, balancing, oil testing & thermography across India.',
          ogDescription:
            'Reach Rinkesh Patel (+91 9106616179) for plant condition monitoring audits in India.',
          canonicalPath: '/contact',
          ogType: 'website' as const,
          ogImage: '/og.jpg',
          jsonLd: null,
        };
      default:
        return {
          title: 'TM Industrial Solution | Condition Monitoring India',
          ogTitle: 'TM Industrial Solution | Condition Monitoring India',
          description:
            'Prevent unplanned downtime with vibration analysis, laser shaft alignment, oil analysis, fan balancing & thermography across India. Book an audit today.',
          ogDescription:
            'Vibration analysis, laser alignment, oil testing, balancing & thermography across India.',
          canonicalPath: '/',
          ogType: 'website' as const,
          ogImage: '/og.jpg',
          jsonLd: null,
        };
    }
  }, [page, activeArticle]);

  useSeo(seoPayload);

  // Smoothly scroll to #industries or #faq when arriving from another page
  useEffect(() => {
    if (page === 'home' && pendingHomeSection) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingHomeSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setPendingHomeSection(null);
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [page, pendingHomeSection]);

  // Highlight 'Industries' nav link when scrolling through the Industries section on Home
  useEffect(() => {
    if (page !== 'home') return;
    const target = document.getElementById('industries');
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav('industries');
          } else {
            setActiveNav('home');
          }
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [page]);

  const handleNavigate = useCallback(
    (target: NavKey) => {
      if (target === 'industries' || target === 'faq') {
        setActiveNav(target === 'industries' ? 'industries' : 'home');
        if (page === 'home') {
          const el = document.getElementById(target);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          setPage('home');
          setActiveArticleSlug(null);
          syncBrowserUrl('home');
          setPendingHomeSection(target);
        }
        return;
      }

      setFocusServiceId(null);
      setActiveArticleSlug(null);
      setPage(target);
      setActiveNav(target);
      syncBrowserUrl(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [page]
  );

  const handleNavigateServices = useCallback((serviceId?: string) => {
    setFocusServiceId(serviceId || null);
    setActiveArticleSlug(null);
    setPage('services');
    setActiveNav('services');
    syncBrowserUrl('services');
    if (!serviceId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateBlogs = useCallback((articleSlug?: string) => {
    setFocusServiceId(null);
    setActiveArticleSlug(articleSlug || null);
    setPage('blogs');
    setActiveNav('blogs');
    syncBrowserUrl('blogs', articleSlug || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectArticle = useCallback((slug: string | null) => {
    setActiveArticleSlug(slug);
    syncBrowserUrl('blogs', slug);
  }, []);

  const handleNavigateContact = useCallback((serviceTitle?: string) => {
    setPrefillService(serviceTitle || null);
    setActiveArticleSlug(null);
    setPage('contact');
    setActiveNav('contact');
    syncBrowserUrl('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#071D36]">
        <Navbar activeNav={activeNav} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${activeArticleSlug || 'index'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {page === 'home' && (
                <HomePage
                  onNavigateAbout={() => handleNavigate('about')}
                  onNavigateServices={handleNavigateServices}
                  onNavigateBlogs={handleNavigateBlogs}
                  onNavigateContact={handleNavigateContact}
                />
              )}

              {page === 'about' && (
                <AboutPage
                  onNavigateServices={handleNavigateServices}
                  onNavigateContact={() => handleNavigateContact()}
                />
              )}

              {page === 'services' && (
                <ServicesPage
                  focusServiceId={focusServiceId}
                  onRequestService={(title) => handleNavigateContact(title)}
                />
              )}

              {page === 'blogs' && (
                <BlogPage
                  activeArticleSlug={activeArticleSlug}
                  onSelectArticle={handleSelectArticle}
                  onRequestService={(title) => handleNavigateContact(title)}
                />
              )}

              {page === 'contact' && <ContactPage prefillService={prefillService} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onSelectService={(serviceId) => handleNavigateServices(serviceId)}
        />
      </div>
    </MotionConfig>
  );
}
