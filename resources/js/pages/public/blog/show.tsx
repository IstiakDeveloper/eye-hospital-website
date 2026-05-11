import { Link } from '@inertiajs/react';
import { Calendar, Clock } from 'lucide-react';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';

type Seo = { title: string; description?: string | null };
type Post = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    body: string | null;
    image_url: string | null;
    published_at: string | null;
};

function readingMinutes(html: string | null): number {
    if (!html) {
        return 0;
    }
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const words = text.split(' ').filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
}

function formatDate(iso: string | null): string | null {
    if (!iso) {
        return null;
    }
    try {
        return new Intl.DateTimeFormat('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(new Date(iso));
    } catch {
        return null;
    }
}

export default function BlogShow({ post, seo }: { post: Post; seo: Seo }) {
    const dateLabel = formatDate(post.published_at);
    const minutes = readingMinutes(post.body);

    return (
        <>
            <SeoHead seo={seo} />
            <article className="relative">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-sky-100/50 via-indigo-50/20 to-transparent" aria-hidden />

                <div className="relative mx-auto max-w-3xl px-3 pb-16 pt-8 sm:px-4 sm:pb-20 sm:pt-10 md:pb-24 md:pt-14">
                    <Button asChild variant="ghost" className="mb-6 min-h-10 -ml-1 px-2 text-slate-600 hover:text-slate-900 sm:mb-8 sm:-ml-2">
                        <Link href="/blog">← Back to blog</Link>
                    </Button>

                    {post.image_url ? (
                        <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-lg ring-1 ring-slate-200/40 sm:rounded-2xl">
                            <div className="aspect-[21/9] sm:aspect-video">
                                <img
                                    src={post.image_url}
                                    alt=""
                                    className="h-full w-full object-cover"
                                    fetchPriority="high"
                                />
                            </div>
                        </div>
                    ) : null}

                    <header className={post.image_url ? 'mt-6 sm:mt-10' : 'mt-0'}>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                            {dateLabel ? (
                                <span className="inline-flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                                    {dateLabel}
                                </span>
                            ) : null}
                            {post.body ? (
                                <span className="inline-flex items-center gap-1.5">
                                    <Clock className="h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                                    {minutes} min read
                                </span>
                            ) : null}
                        </div>
                        <h1 className="mt-3 text-2xl font-bold tracking-tight text-balance text-slate-900 sm:mt-4 sm:text-3xl md:text-4xl lg:text-[2.5rem] lg:leading-tight">
                            {post.title}
                        </h1>
                        {post.excerpt ? (
                            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg md:text-xl">
                                {post.excerpt}
                            </p>
                        ) : null}
                    </header>

                    {post.body ? (
                        <div
                            className="prose prose-sm prose-slate mt-8 max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-8 prose-h2:text-xl prose-h3:mt-6 prose-h3:text-lg prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:border-primary/30 prose-blockquote:text-slate-700 prose-img:rounded-lg prose-hr:border-slate-200 sm:prose-base sm:prose-lg sm:mt-12 sm:prose-h2:mt-10 sm:prose-h2:text-2xl sm:prose-h3:mt-8 sm:prose-h3:text-xl sm:prose-img:rounded-xl"
                            dangerouslySetInnerHTML={{ __html: post.body }}
                        />
                    ) : null}
                </div>
            </article>
        </>
    );
}
