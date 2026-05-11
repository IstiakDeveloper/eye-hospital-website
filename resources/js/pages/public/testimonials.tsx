import { Quote } from 'lucide-react';
import SeoHead from '@/components/site/seo-head';
import { Card, CardContent } from '@/components/ui/card';

type Seo = { title: string; description?: string | null };
type Testimonial = {
    id: number;
    name: string;
    role: string | null;
    quote: string;
    photo_url: string | null;
    rating: number;
};

export default function TestimonialsPage({ testimonials, seo }: { testimonials: Testimonial[]; seo: Seo }) {
    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-4xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">Testimonials</h1>
                <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
                    We are grateful for the trust our patients place in us.
                </p>
                <div className="mt-8 space-y-4 sm:mt-12 sm:space-y-6">
                    {testimonials.map((t) => (
                        <Card key={t.id} className="border-slate-200/80 shadow-sm">
                            <CardContent className="flex flex-col gap-5 p-4 sm:gap-6 sm:p-6 md:flex-row md:items-start">
                                <div className="mx-auto h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100 md:mx-0">
                                    {t.photo_url ? (
                                        <img src={t.photo_url} alt="" className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-xs text-slate-400">Photo</div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <Quote className="h-8 w-8 text-primary/25" />
                                    <p className="mt-2 text-base leading-relaxed text-slate-700 sm:text-lg">{t.quote}</p>
                                    <p className="mt-4 font-semibold text-slate-900">{t.name}</p>
                                    <p className="text-sm text-slate-500">{t.role}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
