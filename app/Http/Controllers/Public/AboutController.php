<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function __invoke(): Response
    {
        $settings = SiteSetting::allKeyed();

        return Inertia::render('public/about', [
            'body' => $settings['about_page_body'] ?? '',
            'seo' => SeoPresenter::forPage(
                'about',
                'About Us',
                'Learn about Mousumi Eye Hospital, our mission, and our commitment to eye care excellence.'
            ),
        ]);
    }
}
