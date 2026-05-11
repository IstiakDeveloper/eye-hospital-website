import { Link } from '@inertiajs/react';
import SeoHead from '@/components/site/seo-head';
import { Card, CardContent } from '@/components/ui/card';

type Seo = { title: string; description?: string | null };
type Doctor = {
    id: number;
    name: string;
    slug: string;
    title: string | null;
    bio: string | null;
    photo_url: string | null;
    specialties: string | null;
};

export default function DoctorsIndex({ doctors, seo }: { doctors: Doctor[]; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-6xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">Doctors</h1>
                <p className="mt-3 max-w-2xl text-slate-600">Meet our ophthalmology team.</p>
                <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {doctors.map((d) => (
                        <Link key={d.id} href={`/doctors/${d.slug}`}>
                            <Card className="overflow-hidden border-slate-200/80 shadow-sm transition hover:shadow-md">
                                <div className="aspect-[4/5] bg-slate-100">
                                    {d.photo_url ? (
                                        <img src={d.photo_url} alt="" className="h-full w-full object-cover" loading="lazy" />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-slate-400">Photo</div>
                                    )}
                                </div>
                                <CardContent className="p-4 sm:p-5">
                                    <h2 className="text-lg font-semibold text-slate-900">{d.name}</h2>
                                    <p className="text-sm text-primary">{d.title}</p>
                                    {d.specialties ? <p className="mt-2 line-clamp-2 text-xs text-slate-600">{d.specialties}</p> : null}
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
