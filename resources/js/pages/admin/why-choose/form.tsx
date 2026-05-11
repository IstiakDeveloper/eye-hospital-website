import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Row = {
    id: number;
    title: string;
    description: string | null;
    icon: string;
    sort_order: number;
    is_published: boolean;
};

export default function AdminWhyChooseForm({ item }: { item: Row | null }) {
    const form = useForm({
        title: item?.title ?? '',
        description: item?.description ?? '',
        icon: item?.icon ?? 'Shield',
        sort_order: item?.sort_order ?? 0,
        is_published: item?.is_published ?? true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (item) {
            form.put(`/admin/why-choose-items/${item.id}`);
        } else {
            form.post('/admin/why-choose-items');
        }
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/why-choose-items">← Back</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">{item ? 'Edit item' : 'New item'}</h1>
            <form onSubmit={submit} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <textarea
                        id="description"
                        className="border-input flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.description}
                        onChange={(e) => form.setData('description', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="icon">Icon (Lucide name)</Label>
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
