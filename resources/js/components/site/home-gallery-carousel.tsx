import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type GallerySlide = {
    id: number;
    title: string | null;
    image_url: string | null;
};

const MAX_DOTS = 10;

export default function HomeGalleryCarousel({ items }: { items: GallerySlide[] }) {
    const [index, setIndex] = useState(0);
    const len = items.length;
    const thumbRefs = useRef<Map<number, HTMLButtonElement | null>>(new Map());
    const stripRef = useRef<HTMLDivElement>(null);
    /** Avoid `scrollIntoView` on the window — only scroll the thumbnail strip horizontally. */
    const prevIndexRef = useRef<number | null>(null);

    const go = useCallback(
        (dir: -1 | 1) => {
            if (len === 0) {
                return;
            }
            setIndex((i) => (i + dir + len) % len);
        },
        [len],
    );

    useEffect(() => {
        if (len <= 1) {
            return;
        }
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (mq.matches) {
            return;
        }
        const t = window.setInterval(() => setIndex((i) => (i + 1) % len), 6500);

        return () => window.clearInterval(t);
    }, [len]);

    useEffect(() => {
        if (index >= len && len > 0) {
            setIndex(0);
        }
    }, [index, len]);

    useEffect(() => {
        prevIndexRef.current = null;
    }, [len]);

    useEffect(() => {
        if (len <= 1) {
            return;
        }
        const strip = stripRef.current;
        const id = items[index]?.id;
        const thumb = id != null ? thumbRefs.current.get(id) ?? null : null;
        if (!strip || !thumb) {
            return;
        }

        if (prevIndexRef.current === null) {
            prevIndexRef.current = index;
            return;
        }
        if (prevIndexRef.current === index) {
            return;
        }
        prevIndexRef.current = index;

        const thumbLeft = thumb.offsetLeft;
        const thumbW = thumb.offsetWidth;
        const target = thumbLeft - (strip.clientWidth - thumbW) / 2;
        const max = Math.max(0, strip.scrollWidth - strip.clientWidth);
        strip.scrollTo({
            left: Math.max(0, Math.min(target, max)),
            behavior: 'smooth',
        });
    }, [index, items, len]);

    if (len === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300/80 bg-white/50 px-6 py-14 text-center backdrop-blur-sm">
                <p className="text-slate-600">
                    No published gallery photos yet. Add images from the admin <strong>Gallery</strong> section, then mark them
                    published.
                </p>
                <Button asChild className="mt-4" variant="outline">
                    <Link href="/gallery">Open gallery page</Link>
                </Button>
            </div>
        );
    }

    const current = items[index];
    const showDots = len <= MAX_DOTS;

    return (
        <div className="mx-auto max-w-5xl">
            <div className="relative min-w-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/60 bg-slate-900/5 shadow-xl ring-1 ring-slate-200/60">
                    {items.map((item, i) => (
                        <div
                            key={item.id}
                            className={cn(
                                'absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none',
                                i === index ? 'z-10 opacity-100' : 'z-0 opacity-0',
                            )}
                            aria-hidden={i !== index}
                        >
                            {item.image_url ? (
                                <img
                                    src={item.image_url}
                                    alt={item.title ?? 'Hospital gallery'}
                                    className="h-full w-full object-cover"
                                    loading={i === 0 ? 'eager' : 'lazy'}
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center bg-slate-200 text-slate-500">No image</div>
                            )}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent px-3 pb-4 pt-12 sm:px-6 sm:pb-6 sm:pt-16">
                                {item.title ? (
                                    <p className="text-base font-semibold text-white drop-shadow-sm sm:text-lg">{item.title}</p>
                                ) : null}
                            </div>
                        </div>
                    ))}
                </div>

                {len > 1 ? (
                    <>
                        <Button
                            type="button"
                            variant="secondary"
                            size="icon"
                            className="absolute top-1/2 left-1.5 z-20 h-11 w-11 -translate-y-1/2 rounded-full border border-white/40 bg-white/90 shadow-lg backdrop-blur-sm hover:bg-white sm:left-2"
                            aria-label="Previous photo"
                            onClick={() => go(-1)}
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            size="icon"
                            className="absolute top-1/2 right-1.5 z-20 h-11 w-11 -translate-y-1/2 rounded-full border border-white/40 bg-white/90 shadow-lg backdrop-blur-sm hover:bg-white sm:right-2"
                            aria-label="Next photo"
                            onClick={() => go(1)}
                        >
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </>
                ) : null}
            </div>

            {len > 1 ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-slate-600">
                        <span className="tabular-nums text-slate-900">{index + 1}</span>
                        <span className="text-slate-400"> / </span>
                        <span className="tabular-nums text-slate-600">{len}</span>
                        <span className="ml-2 hidden text-slate-500 sm:inline">Swipe thumbnails for more</span>
                    </p>
                    {showDots ? (
                        <div className="flex max-w-full flex-wrap justify-end gap-1.5">
                            {items.map((item, i) => (
                                <button
                                    key={`dot-${item.id}`}
                                    type="button"
                                    aria-label={`Show slide ${i + 1}`}
                                    className={cn(
                                        'h-2.5 shrink-0 rounded-full transition-all duration-300 motion-reduce:transition-none',
                                        i === index ? 'w-8 bg-primary' : 'w-2.5 bg-slate-300 hover:bg-slate-400',
                                    )}
                                    onClick={() => setIndex(i)}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-slate-500">Use arrows or thumbnails below</p>
                    )}
                </div>
            ) : null}

            {len > 1 ? (
                <div className="relative mt-3">
                    <div
                        ref={stripRef}
                        className="flex snap-x snap-mandatory gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain py-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300/80 [&::-webkit-scrollbar-track]:bg-slate-100"
                        role="list"
                        aria-label="Gallery thumbnails — scroll horizontally"
                    >
                        {items.map((item, i) => (
                            <button
                                key={item.id}
                                type="button"
                                role="listitem"
                                ref={(el) => {
                                    if (el) {
                                        thumbRefs.current.set(item.id, el);
                                    } else {
                                        thumbRefs.current.delete(item.id);
                                    }
                                }}
                                onClick={() => setIndex(i)}
                                aria-label={item.title ? `Show: ${item.title}` : `Show photo ${i + 1}`}
                                aria-current={i === index}
                                className={cn(
                                    'relative h-16 w-[5.5rem] shrink-0 snap-start overflow-hidden rounded-lg border-2 bg-slate-100 shadow-sm transition motion-reduce:transition-none sm:h-[4.5rem] sm:w-24',
                                    i === index
                                        ? 'border-primary ring-2 ring-primary/25'
                                        : 'border-transparent opacity-90 hover:border-slate-200 hover:opacity-100',
                                )}
                            >
                                {item.image_url ? (
                                    <img src={item.image_url} alt="" className="h-full w-full object-cover" loading="lazy" />
                                ) : (
                                    <span className="flex h-full items-center justify-center text-xs text-slate-400">—</span>
                                )}
                            </button>
                        ))}
                    </div>
                    <div
                        className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white via-white/40 to-transparent"
                        aria-hidden
                    />
                    <div
                        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/40 to-transparent"
                        aria-hidden
                    />
                </div>
            ) : (
                <p className="mt-4 text-center text-sm text-slate-500">
                    Add more published photos in Gallery for a slideshow and thumbnail strip.
                </p>
            )}

            {current?.title ? <p className="mt-2 text-center text-sm text-slate-600 md:hidden">{current.title}</p> : null}
        </div>
    );
}
