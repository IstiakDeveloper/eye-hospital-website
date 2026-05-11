<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use App\Support\Media;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialPageController extends Controller
{
    public function __invoke(): Response
    {
        $testimonials = Testimonial::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Testimonial $t) => [
                'id' => $t->id,
                'name' => $t->name,
                'role' => $t->role,
                'quote' => $t->quote,
                'photo_url' => Media::url($t->photo_path),
                'rating' => $t->rating,
            ]);

        return Inertia::render('public/testimonials', [
            'testimonials' => $testimonials,
            'seo' => SeoPresenter::forPage(
                'testimonials',
                'Testimonials',
                'Patient experiences and reviews of Mousumi Eye Hospital.'
            ),
        ]);
    }
}
