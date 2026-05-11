import { Link } from '@inertiajs/react';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';

type Seo = { title: string; description?: string | null };

export default function About({ body, seo }: { body: string; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-3xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">About us</h1>
                <div
                    className="prose prose-sm prose-slate mt-8 max-w-none sm:prose-base"
                    dangerouslySetInnerHTML={{ __html: body }}
                />
                <Button asChild className="mt-10">
                    <Link href="/appointment">Book appointment</Link>
                </Button>
            </div>
        </>
    );
}
