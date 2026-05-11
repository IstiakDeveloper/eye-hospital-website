import { Head } from '@inertiajs/react';

type Seo = {
    title: string;
    description?: string | null;
    og_title?: string | null;
    og_description?: string | null;
    og_image?: string | null;
};

export default function SeoHead({
    seo,
    jsonLd,
}: {
    seo: Seo;
    jsonLd?: Record<string, unknown> | null;
}) {
    const desc = seo.description ?? '';
    const ogTitle = seo.og_title ?? seo.title;
    const ogDesc = seo.og_description ?? desc;
    const url = typeof window !== 'undefined' ? window.location.href : '';

    return (
        <Head title={seo.title}>
            {desc ? <meta name="description" content={desc} /> : null}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={ogTitle} />
            {ogDesc ? <meta property="og:description" content={ogDesc} /> : null}
            {seo.og_image ? <meta property="og:image" content={seo.og_image} /> : null}
            {url ? <meta property="og:url" content={url} /> : null}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={ogTitle} />
            {ogDesc ? <meta name="twitter:description" content={ogDesc} /> : null}
            {jsonLd ? (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            ) : null}
        </Head>
    );
}
