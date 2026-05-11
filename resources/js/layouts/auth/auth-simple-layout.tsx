import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center bg-background px-4 py-10 sm:px-6">
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,hsl(var(--primary)/0.14),transparent_70%)]"
                aria-hidden
            />

            <div className="relative w-full max-w-md">
                <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link href={home()} className="flex flex-col items-center gap-3">
                            <img
                                src="/logo.png"
                                alt="Mousumi Eye Hospital"
                                className="h-12 w-12 rounded-xl object-contain"
                            />
                            <span className="text-center text-sm font-semibold text-foreground">
                                Mousumi Eye Hospital
                            </span>
                        </Link>

                        <div className="space-y-1 text-center">
                            <h1 className="text-xl font-semibold">{title}</h1>
                            <p className="text-sm text-muted-foreground">{description}</p>
                        </div>
                    </div>

                    <div className="mt-6">{children}</div>
                </div>
            </div>
        </div>
    );
}
