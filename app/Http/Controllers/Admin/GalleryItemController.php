<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class GalleryItemController extends Controller
{
    /** Keep within typical PHP `max_file_uploads` (often 20). Raise in php.ini if you need more per request. */
    private const MAX_FILES_PER_UPLOAD = 20;

    public function index(): Response
    {
        return Inertia::render('admin/gallery/index', [
            'items' => GalleryItem::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/gallery/form', [
            'item' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'images' => ['required', 'array', 'min:1', 'max:'.self::MAX_FILES_PER_UPLOAD],
            'images.*' => ['file', 'image', 'max:6144'],
            'is_published' => ['sometimes', 'boolean'],
        ]);

        $published = $request->boolean('is_published', true);
        $files = array_values($validated['images']);

        $count = 0;

        DB::transaction(function () use ($files, $published, &$count): void {
            $base = (int) (GalleryItem::query()->max('sort_order') ?? 0);

            foreach ($files as $i => $file) {
                $path = $file->store('gallery', 'public');
                GalleryItem::query()->create([
                    'title' => null,
                    'image_path' => $path,
                    'sort_order' => $base + $i + 1,
                    'is_published' => $published,
                ]);
                $count++;
            }
        });

        $message = $count === 1
            ? 'Image added.'
            : "{$count} images added.";

        return redirect()->route('admin.gallery-items.index')->with('success', $message);
    }

    public function edit(GalleryItem $gallery_item): Response
    {
        return Inertia::render('admin/gallery/form', [
            'item' => $gallery_item,
        ]);
    }

    public function update(Request $request, GalleryItem $gallery_item): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['required', 'integer', 'min:0'],
            'is_published' => ['boolean'],
            'image' => ['nullable', 'image', 'max:6144'],
        ]);

        if ($request->hasFile('image')) {
            self::deleteStoredFileIfLocal($gallery_item->image_path);
            $gallery_item->image_path = $request->file('image')->store('gallery', 'public');
        }

        $title = $data['title'] ?? null;
        $gallery_item->title = is_string($title) && trim($title) === '' ? null : $title;
        $gallery_item->sort_order = $data['sort_order'];
        $gallery_item->is_published = $request->has('is_published')
            ? $request->boolean('is_published')
            : $gallery_item->is_published;
        $gallery_item->save();

        return redirect()->route('admin.gallery-items.index')->with('success', 'Image updated.');
    }

    public function destroy(GalleryItem $gallery_item): RedirectResponse
    {
        self::deleteStoredFileIfLocal($gallery_item->image_path);
        $gallery_item->delete();

        return redirect()->route('admin.gallery-items.index')->with('success', 'Image deleted.');
    }

    private static function deleteStoredFileIfLocal(?string $path): void
    {
        if ($path === null || $path === '') {
            return;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return;
        }

        Storage::disk('public')->delete($path);
    }
}
