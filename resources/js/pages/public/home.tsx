import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone, Quote } from 'lucide-react';
import { useState } from 'react';
import DynamicIcon from '@/components/site/dynamic-icon';
import HomeGalleryCarousel, { type GallerySlide } from '@/components/site/home-gallery-carousel';
import { Reveal } from '@/components/site/reveal';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type Seo = {
    title: string;
    description?: string | null;
    og_title?: string | null;
    og_description?: string | null;
    og_image?: string | null;
};

type Service = { id: number; title: string; slug: string; summary: string | null; icon: string };
type Doctor = {
    id: number;
    name: string;
    slug: string;
    title: string | null;
    photo_url: string | null;
    specialties: string | null;
};
type Testimonial = {
    id: number;
    name: string;
    role: string | null;
    quote: string;
    photo_url: string | null;
    rating: number;
};
type Why = { id: number; title: string; description: string | null; icon: string };
type Post = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    image_url: string | null;
    published_at: string | null;
};

type Settings = {
    hospital_name: string;
    hospital_tagline: string;
    hero_title: string;
    hero_subtitle: string;
    hero_image_url: string | null;
    intro_title: string;
    intro_body: string;
    emergency_title: string;
    emergency_body: string;
    emergency_phone: string;
    map_embed_html: string;
    address_line: string;
    phone_primary: string;
    phone_secondary: string;
    email: string;
};

export default function Home({
    settings,
    services,
    featuredDoctors,
    testimonials,
    whyChoose,
    blogPosts,
    gallery,
    seo,
    hospitalSchema,
}: {
    settings: Settings;
    services: Service[];
    featuredDoctors: Doctor[];
    testimonials: Testimonial[];
    whyChoose: Why[];
    blogPosts: Post[];
    gallery: GallerySlide[];
    seo: Seo;
    hospitalSchema: Record<string, unknown>;
}) {
    const [tIndex, setTIndex] = useState(0);
    const t = testimonials[tIndex];

    return (
        <>
            <SeoHead seo={seo} jsonLd={hospitalSchema} />

            <section className="relative overflow-hidden bg-gradient-to-br from-sky-100/55 via-white to-indigo-100/45 py-10 sm:py-14 md:py-20 lg:py-24">
                <div
                    className="pointer-events-none absolute -left-28 top-8 h-80 w-80 rounded-full bg-sky-300/35 blur-3xl animate-float-soft"
                    aria-hidden
                />
                <div
                    className="pointer-events-none absolute -right-24 bottom-4 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl animate-float-soft motion-reduce:animate-none"
                    style={{ animationDelay: '2.5s' }}
                    aria-hidden
                />
                <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-3 sm:gap-10 sm:px-4 md:grid-cols-2">
                    <Reveal>
                        <div className="max-w-xl">
                            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                                {settings.hospital_tagline || 'Mousumi Eye Hospital'}
                            </p>
                            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-3xl md:text-4xl lg:text-5xl">
                                {settings.hero_title || 'Your eye care — we are always by your side.'}
                            </h1>
                            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                                {settings.hero_subtitle ||
                                    'Advanced diagnostics, modern surgery, and a caring team focused on your vision.'}
                            </p>
                            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
                                <Button asChild size="lg" className="w-full shadow-md transition hover:shadow-lg sm:w-auto">
                                    <Link href="/appointment">Book appointment</Link>
                                </Button>
                                <Button
                                    asChild
                                    size="lg"
                                    variant="outline"
                                    className="w-full border-slate-200/80 bg-white/60 backdrop-blur-sm sm:w-auto"
                                >
                                    <Link href="/services">Explore services</Link>
                                </Button>
                            </div>
                        </div>
                    </Reveal>
                    <Reveal delayMs={100}>
                        <div className="relative">
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 shadow-xl ring-1 ring-slate-200/80 transition duration-500 hover:shadow-2xl motion-reduce:transition-none">
                            {settings.hero_image_url ? (
                                <img
                                    src={settings.hero_image_url}
                                    alt="Eye examination at Mousumi Eye Hospital"
                                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.02]"
                                    loading="eager"
                                    fetchPriority="high"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center bg-slate-200 text-slate-500">
                                    Hero image
                                </div>
                            )}
                        </div>
                        <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-slate-200/80 bg-white/95 p-4 shadow-lg backdrop-blur-md md:block">
                            <p className="text-xs font-medium text-slate-500 uppercase">Call us</p>
                            <p className="text-lg font-semibold text-primary">{settings.phone_primary}</p>
                        </div>
                    </div>
                    </Reveal>
                </div>
            </section>

            <section className="relative border-y border-slate-200/60 bg-gradient-to-b from-white via-sky-50/20 to-indigo-50/25 py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
                            {settings.intro_title || 'Excellence in ophthalmology'}
                        </h2>
                        <div
                            className="prose prose-sm prose-slate mx-auto mt-4 max-w-2xl text-center text-slate-600 prose-p:leading-relaxed sm:prose-base"
                            dangerouslySetInnerHTML={{ __html: settings.intro_body }}
                        />
                    </div>
                    </Reveal>
                </div>
            </section>

            <section className="relative overflow-hidden border-y border-slate-200/50 bg-gradient-to-b from-indigo-50/40 via-white to-sky-50/35 py-12 sm:py-16 md:py-20">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/70 to-transparent" aria-hidden />
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                        <div className="mb-10 text-center">
                            <p className="text-xs font-semibold tracking-widest text-primary uppercase">Gallery</p>
                            <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">Our facilities</h2>
                            <p className="mx-auto mt-2 max-w-2xl text-slate-600">
                                A visual tour of our hospital environment and care spaces.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delayMs={120}>
                        <HomeGalleryCarousel items={gallery} />
                    </Reveal>
                    <div className="mt-6 text-center">
                        <Button asChild variant="link" className="text-primary">
                            <Link href="/gallery">View full gallery</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="relative bg-gradient-to-b from-indigo-50/30 via-white to-sky-50/25 py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-widest text-primary uppercase">Services</p>
                            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">Comprehensive eye care</h2>
                            <p className="mt-2 max-w-xl text-slate-600">
                                From cataract surgery to optical services — coordinated under one roof.
                            </p>
                        </div>
                        <Button asChild variant="ghost" className="gap-1 self-start md:self-auto">
                            <Link href="/services">
                                View all <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                    </Reveal>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((s, idx) => (
                            <Reveal key={s.id} delayMs={Math.min(60 + idx * 70, 420)}>
                            <Link href={`/services/${s.slug}`} className="group block">
                                <Card className="h-full border-slate-200/60 bg-white/70 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
                                    <CardContent className="flex flex-col items-center p-5 text-center sm:p-8">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                                            <DynamicIcon name={s.icon} className="h-7 w-7" />
                                        </div>
                                        <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.summary}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative bg-gradient-to-br from-white via-sky-50/15 to-indigo-50/30 py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="mx-auto mb-10 max-w-2xl text-center">
                        <div className="mx-auto h-1 w-12 rounded-full bg-primary" />
                        <h2 className="mt-4 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
                            Why choose us
                        </h2>
                    </div>
                    </Reveal>
                    <div className="grid gap-6 md:grid-cols-2">
                        {whyChoose.map((w, idx) => (
                            <Reveal key={w.id} delayMs={Math.min(idx * 90, 360)}>
                            <div
                                className="flex gap-3 rounded-2xl border border-white/70 bg-white/65 p-4 shadow-md ring-1 ring-slate-200/40 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none sm:gap-4 sm:p-6"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <DynamicIcon name={w.icon} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{w.title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{w.description}</p>
                                </div>
                            </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative bg-gradient-to-b from-sky-50/25 via-white to-indigo-50/20 py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-widest text-primary uppercase">Team</p>
                            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">Featured doctors</h2>
                        </div>
                        <Button asChild variant="ghost" className="gap-1 self-start">
                            <Link href="/doctors">
                                All doctors <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                    </Reveal>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {featuredDoctors.map((d, idx) => (
                            <Reveal key={d.id} delayMs={Math.min(idx * 80, 320)}>
                            <Link href={`/doctors/${d.slug}`} className="group block">
                                <Card className="overflow-hidden border-slate-200/60 bg-white/70 shadow-md ring-1 ring-white/80 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none">
                                    <div className="aspect-[4/5] overflow-hidden bg-slate-100">
                                        {d.photo_url ? (
                                            <img
                                                src={d.photo_url}
                                                alt=""
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-slate-400">Photo</div>
                                        )}
                                    </div>
                                    <CardContent className="p-4 sm:p-5">
                                        <h3 className="font-semibold text-slate-900">{d.name}</h3>
                                        <p className="text-sm text-primary">{d.title}</p>
                                        {d.specialties ? (
                                            <p className="mt-2 line-clamp-2 text-xs text-slate-600">{d.specialties}</p>
                                        ) : null}
                                    </CardContent>
                                </Card>
                            </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative border-y border-slate-200/50 bg-gradient-to-b from-sky-100/35 via-white to-indigo-50/35 py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="mx-auto mb-10 max-w-2xl text-center">
                        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">Patient testimonials</h2>
                        <p className="mt-2 text-slate-600">Stories from people who trust us with their vision.</p>
                    </div>
                    </Reveal>
                    {t ? (
                        <Reveal delayMs={80}>
                        <div className="mx-auto max-w-3xl">
                            <Card className="border-slate-200/60 bg-white/80 shadow-lg ring-1 ring-white/90 backdrop-blur-sm transition duration-300 hover:shadow-xl motion-reduce:transition-none">
                                <CardContent className="flex flex-col gap-5 p-5 sm:gap-6 sm:p-8 md:flex-row md:items-start">
                                    <div className="mx-auto h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100 md:mx-0">
                                        {t.photo_url ? (
                                            <img src={t.photo_url} alt="" className="h-full w-full object-cover" />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-xs text-slate-400">
                                                Photo
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <Quote className="mx-auto h-10 w-10 text-primary/30 md:mx-0" />
                                        <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">{t.quote}</p>
                                        <p className="mt-4 font-semibold text-slate-900">{t.name}</p>
                                        <p className="text-sm text-slate-500">{t.role}</p>
                                    </div>
                                </CardContent>
                            </Card>
                            {testimonials.length > 1 ? (
                                <div className="mt-6 flex justify-center gap-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        className="h-11 w-11"
                                        aria-label="Previous testimonial"
                                        onClick={() =>
                                            setTIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
                                        }
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        className="h-11 w-11"
                                        aria-label="Next testimonial"
                                        onClick={() => setTIndex((i) => (i + 1) % testimonials.length)}
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            ) : null}
                            <div className="mt-6 text-center">
                                <Button asChild variant="link">
                                    <Link href="/testimonials">View all testimonials</Link>
                                </Button>
                            </div>
                        </div>
                        </Reveal>
                    ) : null}
                </div>
            </section>

            <section className="relative py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="grid gap-8 overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-sky-600 to-indigo-700 px-5 py-10 text-primary-foreground shadow-2xl ring-1 ring-white/10 sm:rounded-3xl sm:px-8 sm:py-12 md:grid-cols-2 md:gap-10 md:px-12 md:py-14">
                        <div>
                            <h2 className="text-xl font-bold sm:text-2xl md:text-3xl">Ready for your visit?</h2>
                            <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/90">
                                Book an appointment online. Our team will follow up to confirm your preferred time.
                            </p>
                            <Button asChild size="lg" variant="secondary" className="mt-8 shadow">
                                <Link href="/appointment">Book appointment</Link>
                            </Button>
                        </div>
                        <div className="flex flex-col justify-center rounded-2xl bg-white/10 p-6 backdrop-blur">
                            <p className="text-sm font-medium text-primary-foreground/80 uppercase">Direct line</p>
                            <a
                                href={
                                    settings.phone_primary
                                        ? `tel:${settings.phone_primary.replace(/\s/g, '')}`
                                        : '#'
                                }
                                className="mt-2 break-all text-xl font-bold sm:text-2xl"
                            >
                                {settings.phone_primary}
                            </a>
                            <p className="mt-4 text-sm text-primary-foreground/85">{settings.email}</p>
                        </div>
                    </div>
                    </Reveal>
                </div>
            </section>

            <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 py-10 text-white sm:py-12 md:py-14">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/25 via-transparent to-transparent" aria-hidden />
                <Reveal>
                <div className="relative mx-auto flex max-w-6xl flex-col items-stretch gap-4 px-3 text-center sm:px-4 md:flex-row md:items-center md:justify-between md:text-left">
                    <div className="flex items-start gap-3 text-left sm:items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                            <Phone className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-xs font-semibold tracking-widest text-sky-200 uppercase">
                                {settings.emergency_title || 'Urgent concerns'}
                            </p>
                            <p className="mt-1 max-w-xl text-sm text-slate-200">{settings.emergency_body}</p>
                        </div>
                    </div>
                    <Button asChild size="lg" variant="secondary" className="w-full shrink-0 md:w-auto">
                        <a
                            href={
                                settings.emergency_phone
                                    ? `tel:${settings.emergency_phone.replace(/\s/g, '')}`
                                    : '#'
                            }
                        >
                            Call {settings.emergency_phone}
                        </a>
                    </Button>
                </div>
                </Reveal>
            </section>

            <section className="relative bg-gradient-to-b from-white via-indigo-50/20 to-sky-50/25 py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-widest text-primary uppercase">News</p>
                            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">Blog & updates</h2>
                        </div>
                        <Button asChild variant="ghost" className="gap-1 self-start">
                            <Link href="/blog">
                                All articles <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                    </Reveal>
                    <div className="grid gap-6 md:grid-cols-3">
                        {blogPosts.map((p, idx) => (
                            <Reveal key={p.id} delayMs={Math.min(idx * 90, 360)}>
                            <Link href={`/blog/${p.slug}`} className="group block">
                                <Card className="h-full overflow-hidden border-slate-200/60 bg-white/75 shadow-md ring-1 ring-white/80 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
                                    <div className="aspect-video overflow-hidden bg-slate-100">
                                        {p.image_url ? (
                                            <img
                                                src={p.image_url}
                                                alt=""
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-slate-400">
                                                Article
                                            </div>
                                        )}
                                    </div>
                                    <CardContent className="p-4 sm:p-5">
                                        <h3 className="font-semibold text-slate-900 group-hover:text-primary">{p.title}</h3>
                                        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{p.excerpt}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative border-t border-slate-200/60 bg-gradient-to-b from-sky-50/30 via-white to-indigo-50/25 py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-3 sm:px-4">
                    <Reveal>
                    <div className="mb-8 text-center">
                        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">Visit us</h2>
                        <p className="mt-2 text-slate-600">Naogaon — easy to find on Main Road near Circuit House.</p>
                    </div>
                    </Reveal>
                    <Reveal delayMs={100}>
                    <div className="grid gap-8 lg:grid-cols-2">
                        <div className="min-h-[220px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-inner sm:min-h-[280px] sm:rounded-2xl lg:min-h-[320px]">
                            {settings.map_embed_html ? (
                                <div className="h-full min-h-[220px] w-full sm:min-h-[280px] [&_iframe]:h-full [&_iframe]:min-h-[220px] [&_iframe]:w-full sm:[&_iframe]:min-h-[280px]">
                                    <div dangerouslySetInnerHTML={{ __html: settings.map_embed_html }} />
                                </div>
                            ) : (
                                <div className="flex h-full min-h-[220px] items-center justify-center text-slate-500 sm:min-h-[280px]">
                                    Map embed managed in admin
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm sm:rounded-2xl sm:p-8">
                            <h3 className="text-lg font-semibold text-slate-900">Contact</h3>
                            <p className="mt-2 break-words text-sm text-slate-600">{settings.address_line}</p>
                            <div className="mt-6 space-y-2 text-sm">
                                <p>
                                    <span className="font-medium text-slate-800">Phone: </span>
                                    {settings.phone_primary}
                                    {settings.phone_secondary ? `, ${settings.phone_secondary}` : ''}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-800">Email: </span>
                                    {settings.email}
                                </p>
                            </div>
                            <Button asChild className="mt-6 h-11 w-full sm:mt-8 sm:h-10 sm:w-auto">
                                <Link href="/contact">Contact form</Link>
                            </Button>
                        </div>
                    </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
