import { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, ExternalLink } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  getPublishedBlogPostBySlug,
  getPublishedBlogPosts,
  type BlogCategory,
} from '../seo/blogPosts';
import { resolveSeoRoute } from '../seo/seoRoutes';

interface BlogPagesProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function BlogPages({ slug, onNavigate }: BlogPagesProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'All'>('All');
  const posts = getPublishedBlogPosts();

  if (slug) {
    const post = getPublishedBlogPostBySlug(slug);
    if (!post) return null;

    const route = resolveSeoRoute(`/blog/${post.slug}`)!;
    const relatedPosts = posts.filter((p) => post.relatedSlugs.includes(p.slug));

    return (
      <article className="bg-white py-12 sm:py-20" lang={post.lang}>
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

          <div className="border-b border-neutral-200 pb-8">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#525252]">
              {post.category} · {post.readingTime}
            </p>
            <h1
              className={`mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#101010] ${
                post.lang === 'ml-IN' ? 'font-malayalam' : ''
              }`}
            >
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#404040] sm:text-lg">
              {post.summary}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#525252]">
              <span>
                By <strong className="text-[#101010]">{post.author.name}</strong> ({post.author.role})
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Published {post.publishedDate} · Updated {post.modifiedDate}
                </span>
              </span>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-neutral-200 bg-[#F3F4F6]">
            <img
              src={post.featuredImage}
              alt={post.featuredImageAlt}
              width={1200}
              height={675}
              className="block w-full aspect-[16/9] object-cover"
            />
          </div>

          <div
            className={`mt-10 space-y-10 ${post.lang === 'ml-IN' ? 'font-malayalam' : ''}`}
          >
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-extrabold text-[#101010] sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-[#333333]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6 text-sm text-[#101010]">
                    {section.bullets.map((b) => (
                      <li key={b} className="leading-relaxed">
                        • {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {post.references && post.references.length > 0 && (
            <div className="mt-10 rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#101010]">
                External References
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {post.references.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#101010] underline underline-offset-2 hover:text-neutral-700"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {post.relatedServiceLinks.length > 0 && (
            <div className="mt-10 rounded-3xl bg-[#101010] p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFCC00]">
                Related EvideNow Solutions
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {post.relatedServiceLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 border border-neutral-700 px-4 py-2.5 text-sm font-bold text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {relatedPosts.length > 0 && (
            <div className="mt-14 border-t border-neutral-200 pt-10">
              <h2 className="text-xl font-extrabold text-[#101010]">More Mobility Guides</h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {relatedPosts.map((rel) => (
                  <a
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${rel.slug}`);
                    }}
                    className="rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6 hover:border-[#101010] transition-colors"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                      {rel.category}
                    </p>
                    <h3 className="mt-2 text-base font-extrabold text-[#101010]">{rel.title}</h3>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    );
  }

  // Blog Index: /blog
  const route = resolveSeoRoute('/blog')!;
  const categories: (BlogCategory | 'All')[] = [
    'All',
    'School Transport',
    'Private Bus Transit',
    'Malayalam Guide',
  ];
  const visiblePosts =
    selectedCategory === 'All' ? posts : posts.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
            Resources &amp; Guides
          </p>
          <h1 className="mt-3 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101010]">
            {route.h1}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#404040] sm:text-lg">
            Practical, Kerala-focused articles covering school bus tracking, parent communication,
            and private stage-carriage fleet digitization.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#101010] text-white'
                  : 'border border-neutral-300 bg-white text-[#525252] hover:text-[#101010]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
              }}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200 bg-[#F3F4F6] transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-neutral-200">
                  <img
                    src={post.featuredImage}
                    alt={post.featuredImageAlt}
                    width={1200}
                    height={675}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-bold text-[#525252]">
                    <span>{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{post.readingTime}</span>
                    </span>
                  </div>
                  <h2
                    className={`mt-3 text-lg font-extrabold leading-snug text-[#101010] group-hover:underline underline-offset-2 ${
                      post.lang === 'ml-IN' ? 'font-malayalam' : ''
                    }`}
                  >
                    {post.title}
                  </h2>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed text-[#404040] ${
                      post.lang === 'ml-IN' ? 'font-malayalam' : ''
                    }`}
                  >
                    {post.summary}
                  </p>
                </div>
              </div>
              <div className="border-t border-neutral-200 px-6 py-4 text-xs font-bold text-[#101010] flex items-center justify-between">
                <span>Read article</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
