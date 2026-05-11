<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Doctor;
use App\Models\GalleryItem;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use App\Models\WhyChooseItem;
use App\Support\Media;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $settings = SiteSetting::allKeyed();

        $services = Service::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->limit(6)
            ->get()
            ->map(fn (Service $s) => [
                'id' => $s->id,
                'title' => $s->title,
                'slug' => $s->slug,
                'summary' => $s->summary,
                'icon' => $s->icon,
            ]);

        $doctors = Doctor::query()
            ->where('is_published', true)
            ->where('is_featured', true)
            ->orderBy('sort_order')
            ->limit(4)
            ->get()
            ->map(fn (Doctor $d) => [
                'id' => $d->id,
                'name' => $d->name,
                'slug' => $d->slug,
                'title' => $d->title,
                'photo_url' => Media::url($d->photo_path),
                'specialties' => $d->specialties,
            ]);

        $testimonials = Testimonial::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->limit(12)
            ->get()
            ->map(fn (Testimonial $t) => [
                'id' => $t->id,
                'name' => $t->name,
                'role' => $t->role,
                'quote' => $t->quote,
                'photo_url' => Media::url($t->photo_path),
                'rating' => $t->rating,
            ]);

        $whyChoose = WhyChooseItem::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (WhyChooseItem $w) => [
                'id' => $w->id,
                'title' => $w->title,
                'description' => $w->description,
                'icon' => $w->icon,
            ]);

        $posts = BlogPost::query()
            ->published()
            ->orderByDesc('published_at')
            ->limit(3)
            ->get()
            ->map(fn (BlogPost $p) => [
                'id' => $p->id,
                'title' => $p->title,
                'slug' => $p->slug,
                'excerpt' => $p->excerpt,
                'image_url' => Media::url($p->featured_image_path),
                'published_at' => $p->published_at?->toIso8601String(),
            ]);

        $gallery = GalleryItem::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->limit(16)
            ->get()
            ->map(fn (GalleryItem $g) => [
                'id' => $g->id,
                'title' => $g->title,
                'image_url' => Media::url($g->image_path),
            ]);

        $seo = SeoPresenter::forPage(
            'home',
            'Mousumi Eye Hospital — Advanced eye care in Naogaon',
            'Comprehensive ophthalmology, cataract surgery, glaucoma care, optical services, and diagnostics.'
        );

        $hospitalSchema = [
            '@context' => 'https://schema.org',
            '@type' => 'Hospital',
            'name' => $settings['hospital_name'] ?? 'Mousumi Eye Hospital',
            'description' => $settings['hospital_tagline'] ?? null,
            'url' => url('/'),
            'logo' => url('/logo.png'),
            'image' => $settings['hero_image_url'] ?? url('/logo.png'),
            'telephone' => $settings['phone_primary'] ?? null,
            'email' => $settings['email'] ?? null,
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => $settings['address_line'] ?? null,
                'addressLocality' => 'Naogaon',
                'addressCountry' => 'BD',
            ],
            'medicalSpecialty' => 'Ophthalmology',
        ];

        return Inertia::render('public/home', [
            'settings' => [
                'hospital_name' => $settings['hospital_name'] ?? 'Mousumi Eye Hospital',
                'hospital_tagline' => $settings['hospital_tagline'] ?? '',
                'hero_title' => $settings['hero_title'] ?? '',
                'hero_subtitle' => $settings['hero_subtitle'] ?? '',
                'hero_image_url' => $settings['hero_image_url'] ?? null,
                'intro_title' => $settings['intro_title'] ?? '',
                'intro_body' => $settings['intro_body'] ?? '',
                'emergency_title' => $settings['emergency_title'] ?? '',
                'emergency_body' => $settings['emergency_body'] ?? '',
                'emergency_phone' => $settings['emergency_phone'] ?? '',
                'map_embed_html' => $settings['map_embed_html'] ?? '',
                'address_line' => $settings['address_line'] ?? '',
                'phone_primary' => $settings['phone_primary'] ?? '',
                'phone_secondary' => $settings['phone_secondary'] ?? '',
                'email' => $settings['email'] ?? '',
                'social_facebook' => $settings['social_facebook'] ?? '',
                'social_youtube' => $settings['social_youtube'] ?? '',
                'social_instagram' => $settings['social_instagram'] ?? '',
            ],
            'services' => $services,
            'featuredDoctors' => $doctors,
            'testimonials' => $testimonials,
            'whyChoose' => $whyChoose,
            'blogPosts' => $posts,
            'gallery' => $gallery,
            'seo' => $seo,
            'hospitalSchema' => $hospitalSchema,
        ]);
    }
}
