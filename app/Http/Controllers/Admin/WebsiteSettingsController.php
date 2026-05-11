<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WebsiteSettingsController extends Controller
{
    private const KEYS = [
        'hospital_name',
        'hospital_tagline',
        'address_line',
        'phone_primary',
        'phone_secondary',
        'email',
        'map_embed_html',
        'social_facebook',
        'social_youtube',
        'social_instagram',
        'robots_txt',
        'about_page_body',
    ];

    public function edit(): Response
    {
        $all = SiteSetting::allKeyed();
        $values = [];
        foreach (self::KEYS as $key) {
            $values[$key] = $all[$key] ?? '';
        }

        return Inertia::render('admin/settings/website', [
            'values' => $values,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'hospital_name' => ['required', 'string', 'max:255'],
            'hospital_tagline' => ['nullable', 'string', 'max:500'],
            'address_line' => ['nullable', 'string', 'max:500'],
            'phone_primary' => ['nullable', 'string', 'max:100'],
            'phone_secondary' => ['nullable', 'string', 'max:100'],
            'email' => ['nullable', 'email', 'max:255'],
            'map_embed_html' => ['nullable', 'string', 'max:20000'],
            'social_facebook' => ['nullable', 'string', 'max:500'],
            'social_youtube' => ['nullable', 'string', 'max:500'],
            'social_instagram' => ['nullable', 'string', 'max:500'],
            'robots_txt' => ['nullable', 'string', 'max:20000'],
            'about_page_body' => ['nullable', 'string', 'max:50000'],
        ]);

        foreach ($data as $key => $value) {
            SiteSetting::setValue($key, $value);
        }

        return redirect()->route('admin.settings.website.edit')->with('success', 'Website settings saved.');
    }
}
