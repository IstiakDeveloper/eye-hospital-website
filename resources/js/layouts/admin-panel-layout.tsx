import { Link, router, usePage } from '@inertiajs/react';
import {
    Award,
    BookOpen,
    Calendar,
    Home,
    ImageIcon,
    LayoutDashboard,
    LogOut,
    Mail,
    Menu,
    Newspaper,
    Settings2,
    Sparkles,
    Stethoscope,
    Users,
} from 'lucide-react';
import { type PropsWithChildren, useState } from 'react';
import FlashToast from '@/components/site/flash-toast';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const nav = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Homepage', href: '/admin/settings/homepage', icon: Home },
    { label: 'Website', href: '/admin/settings/website', icon: Settings2 },
    { label: 'SEO', href: '/admin/seo', icon: Sparkles },
    { label: 'Services', href: '/admin/services', icon: Stethoscope },
    { label: 'Doctors', href: '/admin/doctors', icon: Users },
    { label: 'Testimonials', href: '/admin/testimonials', icon: BookOpen },
    { label: 'Blog', href: '/admin/blog-posts', icon: Newspaper },
    { label: 'Appointments', href: '/admin/appointments', icon: Calendar },
    { label: 'Messages', href: '/admin/contact-messages', icon: Mail },
    { label: 'Gallery', href: '/admin/gallery-items', icon: ImageIcon },
    { label: 'Why choose us', href: '/admin/why-choose-items', icon: Award },
];

export default function AdminPanelLayout({ children }: PropsWithChildren) {
    const { url, props } = usePage<{ auth: { user: { name: string; email: string } | null } }>();
    const [open, setOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-100">
            <FlashToast />
            <div className="flex">
                <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white shadow-sm lg:block">
                    <div className="flex h-full flex-col">
                        <div className="border-b border-slate-100 px-4 py-5">
                            <Link href="/admin/dashboard" className="flex items-center gap-2">
                                <img src="/logo.png" alt="" className="h-9 w-auto" />
                                <span className="text-sm font-semibold text-slate-900">Admin</span>
                            </Link>
                        </div>
                        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
                            {nav.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-primary',
                                        url.startsWith(item.href) && 'bg-primary/10 text-primary',
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="/settings/profile"
                                className="mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                            >
                                <Settings2 className="h-4 w-4" />
                                Account
                            </Link>
                            <Link
                                href="/"
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                            >
                                <Home className="h-4 w-4" />
                                View website
                            </Link>
                        </nav>
                        <div className="border-t border-slate-100 p-3">
                            <p className="truncate px-2 text-xs text-slate-500">{props.auth.user?.email}</p>
                            <Button
                                variant="ghost"
                                className="mt-1 w-full justify-start gap-2 text-slate-600"
                                onClick={() => router.post('/logout')}
                            >
                                <LogOut className="h-4 w-4" />
                                Log out
                            </Button>
                        </div>
                    </div>
                </aside>

                <div className="min-w-0 flex-1">
                    <div className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
                        <Link href="/admin/dashboard" className="text-sm font-semibold">
                            Admin panel
                        </Link>
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" aria-label="Menu">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>Menu</SheetTitle>
                                </SheetHeader>
                                <nav className="mt-6 flex flex-col gap-1">
                                    {nav.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setOpen(false)}
                                            className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                    <Link href="/" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm">
                                        View website
                                    </Link>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                    <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
                </div>
            </div>
        </div>
    );
}
