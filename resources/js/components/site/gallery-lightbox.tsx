import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export type LightboxItem = {
    id: number;
    title: string | null;
    image_url: string | null;
};

type Props = {
    items: LightboxItem[];
    open: boolean;
    initialIndex: number;
    onOpenChange: (open: boolean) => void;
    onIndexChange?: (index: number) => void;
};

export default function GalleryLightbox({ items, open, initialIndex, onOpenChange, onIndexChange }: Props) {
    const len = items.length;
    const [index, setIndex] = useState(() => Math.max(0, Math.min(initialIndex, Math.max(0, len - 1))));
    const startXRef = useRef<number | null>(null);
    const deltaXRef = useRef(0);

    useEffect(() => {
        if (!open) {
            return;
        }
        setIndex(Math.max(0, Math.min(initialIndex, Math.max(0, len - 1))));
    }, [initialIndex, len, open]);

    useEffect(() => {
        onIndexChange?.(index);
    }, [index, onIndexChange]);

    const go = useCallback(
        (dir: -1 | 1) => {
            if (len <= 1) {
                return;
            }
            setIndex((i) => (i + dir + len) % len);
        },
        [len],
    );

    const current = items[index] ?? null;
    const canNavigate = len > 1;

    const title = useMemo(() => current?.title?.trim() ?? '', [current?.title]);

    useEffect(() => {
        if (!open) {
            return;
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                go(-1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                go(1);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [go, open]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="fixed inset-0 top-0 left-0 h-dvh w-screen max-w-none translate-x-0 translate-y-0 rounded-none border-0 bg-black/95 p-0 shadow-none data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100"
                aria-describedby={undefined}
            >
                <div className="relative h-dvh w-screen overflow-hidden">
                    <div
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_12%,rgb(56_189_248/0.14),transparent_60%),radial-gradient(45%_40%_at_20%_85%,rgb(99_102_241/0.10),transparent_70%)]"
                        aria-hidden
                    />

                    <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                        <Button
                            type="button"
                            variant="secondary"
                            size="icon"
                            className="h-11 w-11 rounded-full border border-white/15 bg-white/10 text-white backdrop-blur hover:bg-white/15"
                            onClick={() => onOpenChange(false)}
                            aria-label="Close"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    {canNavigate ? (
                        <>
                            <Button
                                type="button"
                                variant="secondary"
                                size="icon"
                                className="absolute top-1/2 left-3 z-20 h-12 w-12 -translate-y-1/2 rounded-full border border-white/15 bg-white/10 text-white backdrop-blur hover:bg-white/15"
                                aria-label="Previous"
                                onClick={() => go(-1)}
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </Button>
                            <Button
                                type="button"
                                variant="secondary"
                                size="icon"
                                className="absolute top-1/2 right-3 z-20 h-12 w-12 -translate-y-1/2 rounded-full border border-white/15 bg-white/10 text-white backdrop-blur hover:bg-white/15"
                                aria-label="Next"
                                onClick={() => go(1)}
                            >
                                <ChevronRight className="h-6 w-6" />
                            </Button>
                        </>
                    ) : null}

                    <div
                        className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-black/75 via-black/25 to-transparent px-4 pb-4 pt-10 sm:px-6 sm:pb-6"
                        aria-hidden={!title}
                    />

                    {title ? (
                        <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-4 sm:px-6 sm:pb-6">
                            <p className="max-w-[min(100%,80ch)] text-sm font-medium text-white/90 sm:text-base">
                                {title}
                            </p>
                            {canNavigate ? (
                                <p className="mt-1 text-xs text-white/60">
                                    <span className="tabular-nums">{index + 1}</span>
                                    <span className="mx-1">/</span>
                                    <span className="tabular-nums">{len}</span>
                                    <span className="ml-2 hidden sm:inline">Use ← → keys</span>
                                </p>
                            ) : null}
                        </div>
                    ) : null}

                    <div
                        className="relative z-10 grid h-dvh w-screen place-items-center px-3 py-16 sm:px-6"
                        onTouchStart={(e) => {
                            startXRef.current = e.touches[0]?.clientX ?? null;
                            deltaXRef.current = 0;
                        }}
                        onTouchMove={(e) => {
                            if (startXRef.current == null) {
                                return;
                            }
                            const x = e.touches[0]?.clientX ?? startXRef.current;
                            deltaXRef.current = x - startXRef.current;
                        }}
                        onTouchEnd={() => {
                            const delta = deltaXRef.current;
                            startXRef.current = null;
                            deltaXRef.current = 0;
                            if (!canNavigate) {
                                return;
                            }
                            if (Math.abs(delta) > 55) {
                                go(delta > 0 ? -1 : 1);
                            }
                        }}
                    >
                        {current?.image_url ? (
                            <img
                                src={current.image_url}
                                alt={title}
                                className={cn(
                                    'max-h-full w-auto max-w-full select-none object-contain',
                                    'drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]',
                                )}
                                draggable={false}
                            />
                        ) : (
                            <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-10 text-center text-sm text-white/70">
                                No image
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

