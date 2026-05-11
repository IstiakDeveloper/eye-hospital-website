import { Link } from '@inertiajs/react';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type Seo = { title: string; description?: string | null };
type Post = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    image_url: string | null;
    published_at: string | null;
};

function formatCardDate(iso: string | null): string | null {
    if (!iso) {
        return null;
    }
    try {
        return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
    } catch {
        return null;
    }
}

type Paginator = {
    data: Post[];
    links: { url: string | null; label: string; active: boolean }[];
};

export default function BlogIndex({ posts, seo }: { posts: Paginator; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-6xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">Blog & news</h1>
                <p className="mt-3 max-w-2xl text-slate-600">Articles and updates from Mousumi Eye Hospital.</p>
                <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.data.map((p) => {
                        const cardDate = formatCardDate(p.published_at);
                        return (
                            <Link key={p.id} href={`/blog/${p.slug}`}>
                                <Card className="h-full overflow-hidden border-slate-200/80 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none">
                                    <div className="aspect-video bg-slate-100">
                                        {p.image_url ? (
                                            <img src={p.image_url} alt="" className="h-full w-full object-cover" loading="lazy" />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-slate-400">Article</div>
                                        )}
                                    </div>
                                    <CardContent className="p-4 sm:p-5">
                                        {cardDate ? (
                                            <p className="text-xs font-medium tracking-wide text-primary uppercase">{cardDate}</p>
                                        ) : null}
                                        <h2 className="mt-1 font-semibold text-slate-900">{p.title}</h2>
                                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{p.excerpt}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>
                {posts.links.length > 3 ? (
                    <div className="mt-10 flex flex-wrap justify-center gap-2">
                        {posts.links.map((l, i) =>
                            l.url ? (
                                <Button key={i} variant={l.active ? 'default' : 'outline'} size="sm" asChild>
                                    <Link href={l.url} preserveScroll>
                                        <span dangerouslySetInnerHTML={{ __html: l.label }} />
                                    </Link>
                                </Button>
                            ) : (
                                <Button key={i} variant="ghost" size="sm" disabled>
                                    <span dangerouslySetInnerHTML={{ __html: l.label }} />
                                </Button>
                            ),
                        )}
                    </div>
                ) : null}
            </div>
        </>
    );
}
