<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomepageSettingsController extends Controller
{
    private const KEYS = [
        'hero_title',
        'hero_subtitle',
        'hero_image_url',
        'intro_title',
        'intro_body',
        'emergency_title',
        'emergency_body',
        'emergency_phone',
    ];

    public function edit(): Response
    {
        $all = SiteSetting::allKeyed();
        $values = [];
        foreach (self::KEYS as $key) {
            $values[$key] = $all[$key] ?? '';
        }

        return Inertia::render('admin/settings/homepage', [
            'values' => $values,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'hero_title' => ['nullable', 'string', 'max:500'],
            'hero_subtitle' => ['nullable', 'string', 'max:500'],
            'hero_image_url' => ['nullable', 'string', 'max:2000'],
            'intro_title' => ['nullable', 'string', 'max:255'],
            'intro_body' => ['nullable', 'string', 'max:10000'],
            'emergency_title' => ['nullable', 'string', 'max:255'],
            'emergency_body' => ['nullable', 'string', 'max:2000'],
            'emergency_phone' => ['nullable', 'string', 'max:100'],
        ]);

        foreach ($data as $key => $value) {
            SiteSetting::setValue($key, $value);
        }

        return redirect()->route('admin.settings.homepage.edit')->with('success', 'Homepage content saved.');
    }
}
