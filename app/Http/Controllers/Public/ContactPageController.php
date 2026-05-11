<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class ContactPageController extends Controller
{
    public function __invoke(): Response
    {
        $settings = SiteSetting::allKeyed();

        return Inertia::render('public/contact', [
            'settings' => [
                'map_embed_html' => $settings['map_embed_html'] ?? '',
                'address_line' => $settings['address_line'] ?? '',
                'phone_primary' => $settings['phone_primary'] ?? '',
                'phone_secondary' => $settings['phone_secondary'] ?? '',
                'email' => $settings['email'] ?? '',
            ],
            'seo' => SeoPresenter::forPage(
                'contact',
                'Contact Us',
                'Reach Mousumi Eye Hospital in Naogaon for appointments, directions, and inquiries.'
            ),
        ]);
    }
}
