import { Link } from '@inertiajs/react';
import DynamicIcon from '@/components/site/dynamic-icon';
import SeoHead from '@/components/site/seo-head';
import { Card, CardContent } from '@/components/ui/card';

type Seo = { title: string; description?: string | null };
type Service = { id: number; title: string; slug: string; summary: string | null; icon: string };

export default function ServicesIndex({ services, seo }: { services: Service[]; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-6xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">Services</h1>
                <p className="mt-3 max-w-2xl text-slate-600">
                    Explore our ophthalmology services. Select a service to read more.
                </p>
                <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((s) => (
                        <Link key={s.id} href={`/services/${s.slug}`}>
                            <Card className="h-full border-slate-200/80 shadow-sm transition hover:shadow-md">
                                <CardContent className="flex flex-col items-center p-5 text-center sm:p-8">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                        <DynamicIcon name={s.icon} className="h-7 w-7" />
                                    </div>
                                    <h2 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h2>
                                    <p className="mt-2 text-sm text-slate-600">{s.summary}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
