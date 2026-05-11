<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use App\Support\Media;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    public function __invoke(): Response
    {
        $items = GalleryItem::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (GalleryItem $g) => [
                'id' => $g->id,
                'title' => $g->title,
                'image_url' => Media::url($g->image_path),
            ]);

        return Inertia::render('public/gallery', [
            'items' => $items,
            'seo' => SeoPresenter::forPage(
                'gallery',
                'Photo gallery',
                'Photos of our hospital, facilities, and eye care environment at Mousumi Eye Hospital.'
            ),
        ]);
    }
}
