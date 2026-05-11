import { Link } from '@inertiajs/react';
import { Calendar, Mail, Newspaper, Stethoscope, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Counts = {
    appointments_pending: number;
    appointments_total: number;
    contact_unread: number;
    doctors: number;
    services: number;
    blog_posts: number;
};

export default function AdminDashboard({ counts }: { counts: Counts }) {
    const tiles = [
        { label: 'Pending appointments', value: counts.appointments_pending, href: '/admin/appointments', icon: Calendar },
        { label: 'All appointments', value: counts.appointments_total, href: '/admin/appointments', icon: Calendar },
        { label: 'Unread messages', value: counts.contact_unread, href: '/admin/contact-messages', icon: Mail },
        { label: 'Doctors', value: counts.doctors, href: '/admin/doctors', icon: Users },
        { label: 'Services', value: counts.services, href: '/admin/services', icon: Stethoscope },
        { label: 'Blog posts', value: counts.blog_posts, href: '/admin/blog-posts', icon: Newspaper },
    ];

    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-slate-600">Overview of your hospital website.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tiles.map((t) => (
                    <Link key={t.label} href={t.href}>
                        <Card className="h-full border-slate-200 transition hover:shadow-md">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600">{t.label}</CardTitle>
                                <t.icon className="h-4 w-4 text-primary" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold text-slate-900">{t.value}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
