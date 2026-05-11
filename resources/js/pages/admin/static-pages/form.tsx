import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Page = { id: number; slug: string; title: string; body: string | null };

export default function AdminStaticPageForm({ page }: { page: Page }) {
    const form = useForm({
        title: page.title,
        body: page.body ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        form.put(`/admin/static-pages/${page.slug}`);
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/settings/website">← Website settings</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">Edit: {page.slug}</h1>
            <form onSubmit={submit} className="mt-6 max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="body">Body (HTML)</Label>
                    <textarea
                        id="body"
                        className="border-input flex min-h-[200px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.body}
                        onChange={(e) => form.setData('body', e.target.value)}
                    />
                </div>
                <Button type="submit" disabled={form.processing}>
                    Save
                </Button>
            </form>
        </div>
    );
}
