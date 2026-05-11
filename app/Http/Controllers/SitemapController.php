<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\Doctor;
use App\Models\Service;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $urls = collect([
            route('home'),
            route('about'),
            route('services.index'),
            route('doctors.index'),
            route('appointment'),
            route('testimonials'),
            route('gallery'),
            route('blog.index'),
            route('contact'),
            route('privacy'),
            route('terms'),
        ]);

        $serviceUrls = Service::query()->where('is_published', true)->pluck('slug')
            ->map(fn (string $slug) => route('services.show', $slug));

        $doctorUrls = Doctor::query()->where('is_published', true)->pluck('slug')
            ->map(fn (string $slug) => route('doctors.show', $slug));

        $blogUrls = BlogPost::query()->published()->pluck('slug')
            ->map(fn (string $slug) => route('blog.show', $slug));

        $all = $urls->merge($serviceUrls)->merge($doctorUrls)->merge($blogUrls)->unique()->values();

        $xml = view('sitemap', ['urls' => $all])->render();

        return response($xml, 200)->header('Content-Type', 'application/xml');
    }
}
