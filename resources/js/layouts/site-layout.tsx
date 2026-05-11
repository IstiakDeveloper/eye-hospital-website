import FlashToast from '@/components/site/flash-toast';
import PageLoadingOverlay from '@/components/site/page-loading-overlay';
import SiteFooter from '@/components/site/site-footer';
import SiteHeader from '@/components/site/site-header';
import type { PropsWithChildren } from 'react';

export default function SiteLayout({ children }: PropsWithChildren) {
    return (
        <div className="relative flex min-h-dvh flex-col overflow-x-hidden text-slate-900">
            <div
                className="pointer-events-none fixed inset-0 -z-10 bg-linear-to-br from-sky-100/70 via-white to-indigo-100/55"
                aria-hidden
            />
            <div
                className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgb(125_211_252/0.35),transparent_55%),radial-gradient(ellipse_90%_60%_at_100%_50%,rgb(199_210_254/0.28),transparent_50%),radial-gradient(ellipse_80%_50%_at_0%_80%,rgb(224_242_254/0.5),transparent_45%)]"
                aria-hidden
            />
            <FlashToast />
            <PageLoadingOverlay />
            <SiteHeader />
            <main className="relative min-w-0 flex-1 pb-[env(safe-area-inset-bottom)]">{children}</main>
            <SiteFooter />
        </div>
    );
}
