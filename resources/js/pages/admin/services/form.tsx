import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Service = {
    id: number;
    title: string;
    slug: string | null;
    summary: string | null;
    body: string | null;
    icon: string;
    sort_order: number;
    is_published: boolean;
};

export default function AdminServiceForm({ service }: { service: Service | null }) {
    const form = useForm({
        title: service?.title ?? '',
        slug: service?.slug ?? '',
        summary: service?.summary ?? '',
        body: service?.body ?? '',
        icon: service?.icon ?? 'Eye',
        sort_order: service?.sort_order ?? 0,
        is_published: service?.is_published ?? true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (service) {
            form.put(`/admin/services/${service.id}`);
        } else {
            form.post('/admin/services');
        }
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/services">← Back</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">{service ? 'Edit service' : 'New service'}</h1>
            <form onSubmit={submit} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                        id="title"
                        value={form.data.title}
                        onChange={(e) => form.setData('title', e.target.value)}
                        required
                    />
                    {form.errors.title ? <p className="text-sm text-red-600">{form.errors.title}</p> : null}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="slug">Slug (optional)</Label>
                    <Input id="slug" value={form.data.slug} onChange={(e) => form.setData('slug', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="summary">Summary</Label>
                    <textarea
                        id="summary"
                        className="border-input flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm shadow-xs"
                        value={form.data.summary}
                        onChange={(e) => form.setData('summary', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="body">Body (HTML)</Label>
                    <textarea
                        id="body"
                        className="border-input flex min-h-[120px] w-full rounded-md border px-3 py-2 text-sm shadow-xs"
                        value={form.data.body}
                        onChange={(e) => form.setData('body', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="icon">Icon name (Lucide)</Label>
                    <Input id="icon" value={form.data.icon} onChange={(e) => form.setData('icon', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="sort_order">Sort order</Label>
                    <Input
                        id="sort_order"
                        type="number"
                        value={form.data.sort_order}
                        onChange={(e) => form.setData('sort_order', Number(e.target.value))}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Checkbox
                        id="is_published"
                        checked={form.data.is_published}
                        onCheckedChange={(v) => form.setData('is_published', v === true)}
                    />
                    <Label htmlFor="is_published">Published</Label>
                </div>
                <Button type="submit" disabled={form.processing}>
                    Save
                </Button>
            </form>
        </div>
    );
}
