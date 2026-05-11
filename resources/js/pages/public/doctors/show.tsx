import { Link } from '@inertiajs/react';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';

type Seo = { title: string; description?: string | null };
type Doctor = {
    id: number;
    name: string;
    slug: string;
    title: string | null;
    bio: string | null;
    photo_url: string | null;
    specialties: string | null;
    email: string | null;
    phone: string | null;
};

export default function DoctorShow({ doctor, seo }: { doctor: Doctor; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-5xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <div className="grid gap-8 md:grid-cols-[min(100%,280px)_1fr] md:items-start md:gap-10">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                        {doctor.photo_url ? (
                            <img src={doctor.photo_url} alt="" className="aspect-[4/5] w-full object-cover" />
                        ) : (
                            <div className="flex aspect-[4/5] items-center justify-center text-slate-400">Photo</div>
                        )}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">{doctor.name}</h1>
                        <p className="mt-2 text-base text-primary sm:text-lg">{doctor.title}</p>
                        {doctor.specialties ? <p className="mt-4 text-slate-600">{doctor.specialties}</p> : null}
                        {doctor.bio ? <p className="mt-6 whitespace-pre-line text-slate-700">{doctor.bio}</p> : null}
                        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
                            <Button asChild className="w-full sm:w-auto">
                                <Link href="/appointment">Book with us</Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full sm:w-auto">
                                <Link href="/doctors">All doctors</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
