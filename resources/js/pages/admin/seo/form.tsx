import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type SeoPage = {
    id: number;
    page_key: string;
    meta_title: string | null;
    meta_description: string | null;
    og_title: string | null;
    og_description: string | null;
};

export default function AdminSeoForm({ page }: { page: SeoPage }) {
    const form = useForm({
        meta_title: page.meta_title ?? '',
        meta_description: page.meta_description ?? '',
        og_title: page.og_title ?? '',
        og_description: page.og_description ?? '',
        og_image: null as File | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        form.put(`/admin/seo/${page.id}`, { forceFormData: true });
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/seo">← Back</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">SEO: {page.page_key}</h1>
            <form onSubmit={submit} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="meta_title">Meta title</Label>
                    <Input id="meta_title" value={form.data.meta_title} onChange={(e) => form.setData('meta_title', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="meta_description">Meta description</Label>
                    <textarea
                        id="meta_description"
                        className="border-input flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.meta_description}
                        onChange={(e) => form.setData('meta_description', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="og_title">Open Graph title</Label>
                    <Input id="og_title" value={form.data.og_title} onChange={(e) => form.setData('og_title', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="og_description">Open Graph description</Label>
                    <textarea
                        id="og_description"
                        className="border-input flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.og_description}
                        onChange={(e) => form.setData('og_description', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="og_image">Open Graph image</Label>
                    <Input
                        id="og_image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => form.setData('og_image', e.target.files?.[0] ?? null)}
                    />
                </div>
                <Button type="submit" disabled={form.processing}>
                    Save
                </Button>
            </form>
        </div>
    );
}
