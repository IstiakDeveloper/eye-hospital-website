import { Link } from '@inertiajs/react';
import DynamicIcon from '@/components/site/dynamic-icon';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';

type Seo = { title: string; description?: string | null };
type Service = {
    id: number;
    title: string;
    slug: string;
    summary: string | null;
    body: string | null;
    icon: string;
};

export default function ServiceShow({ service, seo }: { service: Service; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <article className="mx-auto max-w-3xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <DynamicIcon name={service.icon} className="h-9 w-9" />
                </div>
                <h1 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">{service.title}</h1>
                {service.summary ? <p className="mt-4 text-base text-slate-600 sm:text-lg">{service.summary}</p> : null}
                {service.body ? (
                    <div
                        className="prose prose-sm prose-slate mt-8 max-w-none sm:prose-base"
                        dangerouslySetInnerHTML={{ __html: service.body }}
                    />
                ) : null}
                <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
                    <Button asChild className="w-full sm:w-auto">
                        <Link href="/appointment">Book appointment</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full sm:w-auto">
                        <Link href="/services">All services</Link>
                    </Button>
                </div>
            </article>
        </>
    );
}
