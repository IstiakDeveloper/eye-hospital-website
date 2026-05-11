<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class BlogPostController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/blog/index', [
            'posts' => BlogPost::query()->orderByDesc('published_at')->orderByDesc('id')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/blog/form', [
            'post' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $data['slug'] ?: Str::slug($data['title']);

        if ($request->hasFile('featured_image')) {
            $data['featured_image_path'] = $request->file('featured_image')->store('blog', 'public');
        }

        unset($data['featured_image']);
        $data['is_published'] = $request->boolean('is_published');

        BlogPost::query()->create($data);

        return redirect()->route('admin.blog-posts.index')->with('success', 'Article created.');
    }

    public function edit(BlogPost $blog_post): Response
    {
        return Inertia::render('admin/blog/form', [
            'post' => $blog_post,
        ]);
    }

    public function update(Request $request, BlogPost $blog_post): RedirectResponse
    {
        $data = $this->validated($request, $blog_post->id);
        $data['slug'] = $data['slug'] ?: Str::slug($data['title']);

        if ($request->hasFile('featured_image')) {
            if ($blog_post->featured_image_path && ! str_starts_with($blog_post->featured_image_path, 'http')) {
                Storage::disk('public')->delete($blog_post->featured_image_path);
            }
            $data['featured_image_path'] = $request->file('featured_image')->store('blog', 'public');
        }

        unset($data['featured_image']);
        $data['is_published'] = $request->boolean('is_published');

        $blog_post->update($data);

        return redirect()->route('admin.blog-posts.index')->with('success', 'Article updated.');
    }

    public function destroy(BlogPost $blog_post): RedirectResponse
    {
        if ($blog_post->featured_image_path && ! str_starts_with($blog_post->featured_image_path, 'http')) {
            Storage::disk('public')->delete($blog_post->featured_image_path);
        }
        $blog_post->delete();

        return redirect()->route('admin.blog-posts.index')->with('success', 'Article deleted.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('blog_posts', 'slug')->ignore($ignoreId)],
            'excerpt' => ['nullable', 'string', 'max:2000'],
            'body' => ['nullable', 'string'],
            'published_at' => ['nullable', 'date'],
            'featured_image' => ['nullable', 'image', 'max:5120'],
        ]);
    }
}

