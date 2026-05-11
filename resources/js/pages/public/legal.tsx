import SeoHead from '@/components/site/seo-head';

type Seo = { title: string; description?: string | null };

export default function Legal({ title, body, seo }: { title: string; body: string | null; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-3xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">{title}</h1>
                {body ? (
                    <div
                        className="prose prose-sm prose-slate mt-8 max-w-none sm:prose-base"
                        dangerouslySetInnerHTML={{ __html: body }}
                    />
                ) : null}
            </div>
        </>
    );
}
