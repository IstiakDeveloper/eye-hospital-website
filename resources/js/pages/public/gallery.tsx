import { Link } from '@inertiajs/react';
import { useState } from 'react';
import GalleryLightbox from '@/components/site/gallery-lightbox';
import SeoHead from '@/components/site/seo-head';
import { Reveal } from '@/components/site/reveal';
import { Button } from '@/components/ui/button';

type Seo = { title: string; description?: string | null };
type Item = { id: number; title: string | null; image_url: string | null };

export default function GalleryPage({ items, seo }: { items: Item[]; seo: Seo }) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    return (
        <>
            <SeoHead seo={seo} />
            <div className="bg-linear-to-b from-sky-50/50 via-white to-indigo-50/30 px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <Reveal>
                    <div className="mx-auto max-w-6xl text-center">
                        <p className="text-xs font-semibold tracking-widest text-primary uppercase">Gallery</p>
                        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">Our hospital & facilities</h1>
                        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
                            A glimpse of the environment where we care for your vision.
                        </p>
                    </div>
                </Reveal>

                {items.length === 0 ? (
                    <Reveal className="mx-auto mt-12 max-w-lg rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center backdrop-blur-sm">
                        <p className="text-slate-600">No photos have been published yet. Please check back soon.</p>
                        <Button asChild className="mt-6">
                            <Link href="/">Back to home</Link>
                        </Button>
                    </Reveal>
                ) : (
                    <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item, i) => (
                            <Reveal key={item.id} delayMs={Math.min(i * 80, 400)}>
                                <figure className="group overflow-hidden rounded-2xl border border-white/80 bg-white/70 shadow-md ring-1 ring-slate-200/50 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none">
                                    <button
                                        type="button"
                                        className="block w-full text-left"
                                        onClick={() => {
                                            setLightboxIndex(i);
                                            setLightboxOpen(true);
                                        }}
                                        aria-label={item.title ? `Open photo: ${item.title}` : `Open photo ${i + 1}`}
                                    >
                                        <div className="aspect-4/3 overflow-hidden bg-slate-100">
                                            {item.image_url ? (
                                                <img
                                                    src={item.image_url}
                                                    alt={item.title ?? ''}
                                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-slate-400">No image</div>
                                            )}
                                        </div>
                                    </button>
                                    {item.title ? (
                                        <figcaption className="px-4 py-3 text-sm font-medium text-slate-800">{item.title}</figcaption>
                                    ) : null}
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                )}
            </div>

            <GalleryLightbox
                items={items}
                open={lightboxOpen}
                initialIndex={lightboxIndex}
                onOpenChange={setLightboxOpen}
                onIndexChange={setLightboxIndex}
            />
        </>
    );
}
