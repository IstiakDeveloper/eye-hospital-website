import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useEffect, useState } from 'react';
import BlogRichEditor from '@/components/admin/blog-rich-editor';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { publicMediaUrl } from '@/lib/utils';

type Post = {
    id: number;
    title: string;
    slug: string | null;
    excerpt: string | null;
    body: string | null;
    featured_image_path: string | null;
    published_at: string | null;
    is_published: boolean;
};

const EXCERPT_MAX = 2000;

export default function AdminBlogForm({ post }: { post: Post | null }) {
    const form = useForm({
        title: post?.title ?? '',
        slug: post?.slug ?? '',
        excerpt: post?.excerpt ?? '',
        body: post?.body ?? '',
        published_at: post?.published_at ? post.published_at.slice(0, 16) : '',
        is_published: post?.is_published ?? false,
        featured_image: null as File | null,
    });

    const excerptLen = form.data.excerpt.length;
    const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        const file = form.data.featured_image;
        if (!file) {
            setFilePreviewUrl(null);
            return;
        }
        const url = URL.createObjectURL(file);
        setFilePreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [form.data.featured_image]);

    const featuredPreview =
        filePreviewUrl ?? (post?.featured_image_path ? publicMediaUrl(post.featured_image_path) || null : null);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const opts = { forceFormData: true };
        if (post) {
            form.put(`/admin/blog-posts/${post.id}`, opts);
        } else {
            form.post('/admin/blog-posts', opts);
        }
    };

    const resetKey = post?.id ?? 'new';
    const liveSlug = (form.data.slug || '').trim() || slugify(form.data.title) || 'your-slug';

    return (
        <div className="max-w-4xl">
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/blog-posts">← Back to blog</Link>
            </Button>
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">{post ? 'Edit article' : 'New article'}</h1>
                    <p className="mt-1 max-w-xl text-sm text-slate-600">
                        Use the toolbar for headings, lists, quotes, and links. Leave slug empty to auto-generate from the title.
                        The excerpt is used on listing cards and for SEO.
                    </p>
                </div>
                {post?.is_published && post.slug ? (
                    <Button asChild variant="outline" size="sm" className="shrink-0">
                        <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
                            View on site
                        </a>
                    </Button>
                ) : null}
            </div>

            <form onSubmit={submit} className="mt-8 space-y-6">
                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Article details</CardTitle>
                        <CardDescription>Title and URL segment (slug).</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                id="title"
                                value={form.data.title}
                                onChange={(e) => form.setData('title', e.target.value)}
                                required
                                placeholder="e.g. Tips for healthy vision in monsoon"
                            />
                            <InputError message={form.errors.title} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="slug">Slug (optional)</Label>
                            <Input
                                id="slug"
                                value={form.data.slug}
                                onChange={(e) => form.setData('slug', e.target.value)}
                                placeholder="auto-from-title"
                                className="font-mono text-sm"
                            />
                            <p className="text-xs text-slate-500">
                                Public URL preview: <span className="font-medium text-slate-700">/blog/{liveSlug}</span>
                            </p>
                            <InputError message={form.errors.slug} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Summary</CardTitle>
                        <CardDescription>Short teaser for the blog grid and search snippets.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Label htmlFor="excerpt">Excerpt (optional)</Label>
                        <textarea
                            id="excerpt"
                            className="border-input flex min-h-[100px] w-full rounded-md border bg-white px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            value={form.data.excerpt}
                            onChange={(e) => form.setData('excerpt', e.target.value.slice(0, EXCERPT_MAX))}
                            placeholder="2–3 sentences. Shown on the blog listing and meta description if SEO is not customised."
                        />
                        <div className="flex justify-end text-xs text-slate-500">
                            <span className={excerptLen >= EXCERPT_MAX - 50 ? 'font-medium text-amber-700' : ''}>
                                {excerptLen} / {EXCERPT_MAX}
                            </span>
                        </div>
                        <InputError message={form.errors.excerpt} />
                    </CardContent>
                </Card>

                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Article content</CardTitle>
                        <CardDescription>Rich text — saved as HTML for the public article page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <BlogRichEditor
                            initialHtml={post?.body ?? ''}
                            resetKey={resetKey}
                            onHtmlChange={(html) => form.setData('body', html)}
                            disabled={form.processing}
                        />
                        <InputError message={form.errors.body} className="mt-2" />
                    </CardContent>
                </Card>

                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Featured image</CardTitle>
                        <CardDescription>Wide image (16:9 works well) for the top of the article and cards.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {featuredPreview ? (
                            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                                <img src={featuredPreview} alt="" className="aspect-video w-full object-cover" />
                            </div>
                        ) : (
                            <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500">
                                No image selected
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="featured_image">{post ? 'Replace image' : 'Upload image'} (optional)</Label>
                            <Input
                                id="featured_image"
                                type="file"
                                accept="image/*"
                                onChange={(e) => form.setData('featured_image', e.target.files?.[0] ?? null)}
                            />
                            <InputError message={form.errors.featured_image} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-slate-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Publishing</CardTitle>
                        <CardDescription>Schedule a date and mark as published when ready.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="published_at">Publish date & time</Label>
                            <Input
                                id="published_at"
                                type="datetime-local"
                                value={form.data.published_at}
                                onChange={(e) => form.setData('published_at', e.target.value)}
                            />
                            <p className="text-xs text-slate-500">Article is public only when published is on, this date is set, and the date is not in the future.</p>
                            <InputError message={form.errors.published_at} />
                        </div>
                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="is_published"
                                checked={form.data.is_published}
                                onCheckedChange={(v) => form.setData('is_published', v === true)}
                            />
                            <Label htmlFor="is_published">Published</Label>
                        </div>
                        <InputError message={form.errors.is_published} />
                    </CardContent>
                </Card>

                <div className="flex flex-wrap gap-3">
                    <Button type="submit" disabled={form.processing} size="lg">
                        {form.processing ? 'Saving…' : 'Save article'}
                    </Button>
                    <Button asChild type="button" variant="outline" size="lg">
                        <Link href="/admin/blog-posts">Cancel</Link>
                    </Button>
                </div>
            </form>
        </div>
    );
}

function slugify(title: string): string {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
