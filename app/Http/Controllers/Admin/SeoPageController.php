<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SeoPage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SeoPageController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/seo/index', [
            'pages' => SeoPage::query()->orderBy('page_key')->get(),
        ]);
    }

    public function edit(SeoPage $seo_page): Response
    {
        return Inertia::render('admin/seo/form', [
            'page' => $seo_page,
        ]);
    }

    public function update(Request $request, SeoPage $seo_page): RedirectResponse
    {
        $validated = $request->validate([
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:2000'],
            'og_title' => ['nullable', 'string', 'max:255'],
            'og_description' => ['nullable', 'string', 'max:2000'],
            'og_image' => ['nullable', 'image', 'max:4096'],
        ]);

        if ($request->hasFile('og_image')) {
            if ($seo_page->og_image_path && ! str_starts_with($seo_page->og_image_path, 'http')) {
                Storage::disk('public')->delete($seo_page->og_image_path);
            }
            $validated['og_image_path'] = $request->file('og_image')->store('seo', 'public');
        }

        unset($validated['og_image']);

        $seo_page->update($validated);

        return redirect()->route('admin.seo.index')->with('success', 'SEO settings updated.');
    }
}
