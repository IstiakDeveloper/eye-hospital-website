<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\StaticPage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StaticPageController extends Controller
{
    public function edit(string $slug): Response
    {
        $page = StaticPage::query()->where('slug', $slug)->firstOrFail();

        return Inertia::render('admin/static-pages/form', [
            'page' => $page,
        ]);
    }

    public function update(Request $request, string $slug): RedirectResponse
    {
        $page = StaticPage::query()->where('slug', $slug)->firstOrFail();

        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'body' => ['nullable', 'string'],
        ]);

        $page->update($data);

        return redirect()->route('admin.static-pages.edit', $slug)->with('success', 'Page saved.');
    }
}
