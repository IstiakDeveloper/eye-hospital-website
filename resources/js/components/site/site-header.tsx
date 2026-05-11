import { Link, usePage } from '@inertiajs/react';
import { Menu, Phone } from 'lucide-react';
import { useMemo, useState } from 'react';
import SiteSocialIcons from '@/components/site/site-social-icons';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const nav = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Doctors', href: '/doctors' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
];

function isNavActive(currentUrl: string | undefined, href: string): boolean {
    const path = currentUrl ?? '';
    if (href === '/') {
        return path === '/' || path === '';
    }

    return path === href || path.startsWith(`${href}/`);
}

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const page = usePage();
    const url = page.url;
    const site = page.props.site;

    const { topBarLine, subtitle } = useMemo(() => {
        const tag = (site.hospital_tagline ?? '').trim();
        const phone = (site.phone_primary ?? '').trim();
        const name = (site.hospital_name ?? '').trim() || 'Mousumi Eye Hospital';
        if (tag) {
            return {
                topBarLine: tag,
                subtitle: 'Advanced ophthalmology',
            };
        }
        if (phone) {
            return {
                topBarLine: `Call us · ${phone}`,
                subtitle: 'Advanced ophthalmology',
            };
        }
        return {
            topBarLine: `${name} — trusted eye care`,
            subtitle: 'Advanced ophthalmology',
        };
    }, [site.email, site.hospital_name, site.hospital_tagline, site.phone_primary]);

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 pt-[env(safe-area-inset-top)] shadow-sm backdrop-blur-lg">
            <div className="bg-gradient-to-r from-primary via-sky-600 to-primary px-3 py-2 text-xs font-medium text-primary-foreground sm:px-4 md:text-sm">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <p className="max-w-full break-words text-center leading-snug drop-shadow-sm sm:min-w-0 sm:flex-1 sm:text-left md:line-clamp-2">
                        {topBarLine}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:shrink-0 sm:justify-end">
                        {site.phone_primary ? (
                            <a
                                href={`tel:${site.phone_primary.replace(/\s/g, '')}`}
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-primary-foreground ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/25 sm:text-xs"
                            >
                                <Phone className="h-3.5 w-3.5 opacity-90" aria-hidden />
                                <span className="tabular-nums">{site.phone_primary}</span>
                            </a>
                        ) : null}
                        <SiteSocialIcons variant="topbar" />
                    </div>
                </div>
            </div>
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4 md:gap-4 md:py-4">
                <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
                    <img
                        src="/logo.png"
                        alt={`${site.hospital_name} logo`}
                        className="h-9 w-auto shrink-0 sm:h-11 md:h-12"
                        width={120}
                        height={48}
                    />
                    <div className="min-w-0 leading-tight sm:hidden">
                        <p className="truncate text-[11px] font-semibold tracking-wide text-slate-900 uppercase">
                            {site.hospital_name || 'Mousumi Eye Hospital'}
                        </p>
                        <p className="truncate text-[10px] text-slate-500">{subtitle}</p>
                    </div>
                    <div className="hidden min-w-0 leading-tight sm:block">
                        <p className="truncate text-sm font-semibold tracking-wide text-slate-900 uppercase">
                            {site.hospital_name || 'Mousumi Eye Hospital'}
                        </p>
                        <p className="truncate text-xs text-slate-500">{subtitle}</p>
                    </div>
                </Link>

                <nav className="hidden min-w-0 flex-1 justify-center lg:flex">
                    <div className="flex min-w-0 flex-nowrap items-center justify-center gap-0.5">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium text-slate-600 transition-colors duration-200 hover:bg-sky-50 hover:text-primary xl:px-2.5 xl:text-sm',
                                    isNavActive(url, item.href) &&
                                        'bg-gradient-to-r from-sky-100/90 to-indigo-50/80 text-primary shadow-sm',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </nav>

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <Button asChild size="sm" className="hidden shadow-sm sm:inline-flex">
                        <Link href="/appointment">Book appointment</Link>
                    </Button>
                    <Button asChild size="sm" className="shrink-0 sm:hidden">
                        <Link href="/appointment">Book</Link>
                    </Button>

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-11 w-11 min-h-11 min-w-11 shrink-0 lg:hidden"
                                aria-label="Open menu"
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-full p-4 sm:w-[min(100%,360px)] sm:p-6">
                            <SheetHeader>
                                <SheetTitle>Menu</SheetTitle>
                            </SheetHeader>
                            <div className="mt-6 flex flex-col gap-0.5">
                                {nav.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className="flex min-h-11 items-center rounded-lg px-3 py-3.5 text-base font-medium text-slate-700 hover:bg-slate-100 active:bg-slate-100"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                                <Button asChild className="mt-4 h-12 w-full text-base">
                                    <Link href="/appointment" onClick={() => setOpen(false)}>
                                        Book appointment
                                    </Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
