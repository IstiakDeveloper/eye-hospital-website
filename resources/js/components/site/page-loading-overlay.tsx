import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { Spinner } from '@/components/ui/spinner';

function sleep(ms: number) {
    return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export default function PageLoadingOverlay() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        let isActive = false;
        let minDurationPromise: Promise<void> | null = null;

        const removeStart = router.on('start', async () => {
            isActive = true;
            setVisible(true);
            minDurationPromise = sleep(450);
        });

        const removeFinish = router.on('finish', async () => {
            isActive = false;
            try {
                await minDurationPromise;
            } finally {
                if (!isActive) {
                    setVisible(false);
                }
            }
        });

        return () => {
            removeStart();
            removeFinish();
        };
    }, []);

    if (!visible) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-9999 grid place-items-center bg-white/55 backdrop-blur-md supports-backdrop-filter:bg-white/45"
            role="status"
            aria-live="polite"
            aria-label="Loading"
        >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_40%_at_50%_10%,rgb(56_189_248/0.22),transparent_70%),radial-gradient(45%_35%_at_20%_70%,rgb(99_102_241/0.14),transparent_75%),radial-gradient(45%_35%_at_80%_75%,rgb(14_165_233/0.14),transparent_75%)]" />

            <div className="relative flex flex-col items-center gap-4 rounded-2xl border border-slate-200/70 bg-white/75 px-7 py-6 shadow-lg ring-1 ring-slate-200/40 backdrop-blur">
                <div className="relative">
                    <div className="absolute inset-0 -z-10 rounded-2xl bg-sky-400/15 blur-xl" />
                    <img
                        src="/logo.png"
                        alt="Mousumi Eye Hospital"
                        className="h-14 w-14 animate-[pulse_900ms_ease-in-out_infinite] rounded-2xl object-contain"
                    />
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Spinner className="size-4 text-primary" />
                    Loading…
                </div>
            </div>
        </div>
    );
}

