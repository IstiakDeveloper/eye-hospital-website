<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\StaticPage;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class LegalPageController extends Controller
{
    public function privacy(): Response
    {
        $page = StaticPage::query()->where('slug', 'privacy-policy')->firstOrFail();

        return Inertia::render('public/legal', [
            'title' => $page->title,
            'body' => $page->body,
            'seo' => SeoPresenter::forPage(
                'privacy',
                $page->title,
                'Privacy policy for Mousumi Eye Hospital website.'
            ),
        ]);
    }

    public function terms(): Response
    {
        $page = StaticPage::query()->where('slug', 'terms-and-conditions')->firstOrFail();

        return Inertia::render('public/legal', [
            'title' => $page->title,
            'body' => $page->body,
            'seo' => SeoPresenter::forPage(
                'terms',
                $page->title,
                'Terms and conditions for using the Mousumi Eye Hospital website.'
            ),
        ]);
    }
}
