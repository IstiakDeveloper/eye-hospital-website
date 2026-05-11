<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Support\Media;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    public function index(): Response
    {
        $posts = BlogPost::query()
            ->published()
            ->orderByDesc('published_at')
            ->paginate(9)
            ->through(fn (BlogPost $p) => [
                'id' => $p->id,
                'title' => $p->title,
                'slug' => $p->slug,
                'excerpt' => $p->excerpt,
                'image_url' => Media::url($p->featured_image_path),
                'published_at' => $p->published_at?->toIso8601String(),
            ]);

        return Inertia::render('public/blog/index', [
            'posts' => $posts,
            'seo' => SeoPresenter::forPage(
                'blog',
                'News & Articles',
                'Latest news, eye health tips, and updates from Mousumi Eye Hospital.'
            ),
        ]);
    }

    public function show(BlogPost $post): Response
    {
        if (! $post->is_published || ! $post->published_at || $post->published_at->isFuture()) {
            abort(404);
        }

        return Inertia::render('public/blog/show', [
            'post' => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'excerpt' => $post->excerpt,
                'body' => $post->body,
                'image_url' => Media::url($post->featured_image_path),
                'published_at' => $post->published_at?->toIso8601String(),
            ],
            'seo' => SeoPresenter::forPage(
                'blog_'.$post->slug,
                $post->title,
                $post->excerpt
            ),
        ]);
    }
}
