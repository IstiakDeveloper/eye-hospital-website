<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index(): Response
    {
        $services = Service::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Service $s) => [
                'id' => $s->id,
                'title' => $s->title,
                'slug' => $s->slug,
                'summary' => $s->summary,
                'icon' => $s->icon,
            ]);

        return Inertia::render('public/services/index', [
            'services' => $services,
            'seo' => SeoPresenter::forPage(
                'services',
                'Services',
                'Explore our ophthalmology services including cataract surgery, glaucoma care, diagnostics, and optical services.'
            ),
        ]);
    }

    public function show(Service $service): Response
    {
        if (! $service->is_published) {
            abort(404);
        }

        return Inertia::render('public/services/show', [
            'service' => [
                'id' => $service->id,
                'title' => $service->title,
                'slug' => $service->slug,
                'summary' => $service->summary,
                'body' => $service->body,
                'icon' => $service->icon,
            ],
            'seo' => SeoPresenter::forPage(
                'service_'.$service->slug,
                $service->title,
                $service->summary
            ),
        ]);
    }
}
