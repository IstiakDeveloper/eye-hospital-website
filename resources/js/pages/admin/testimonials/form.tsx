import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Row = {
    id: number;
    name: string;
    role: string | null;
    quote: string;
    rating: number;
    sort_order: number;
    is_published: boolean;
};

export default function AdminTestimonialForm({ testimonial }: { testimonial: Row | null }) {
    const form = useForm({
        name: testimonial?.name ?? '',
        role: testimonial?.role ?? '',
        quote: testimonial?.quote ?? '',
        rating: testimonial?.rating ?? 5,
        sort_order: testimonial?.sort_order ?? 0,
        is_published: testimonial?.is_published ?? true,
        photo: null as File | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const opts = { forceFormData: true };
        if (testimonial) {
            form.put(`/admin/testimonials/${testimonial.id}`, opts);
        } else {
            form.post('/admin/testimonials', opts);
        }
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/testimonials">← Back</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">{testimonial ? 'Edit testimonial' : 'New testimonial'}</h1>
            <form onSubmit={submit} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" value={form.data.role} onChange={(e) => form.setData('role', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="quote">Quote</Label>
                    <textarea
                        id="quote"
                        className="border-input flex min-h-[100px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.quote}
                        onChange={(e) => form.setData('quote', e.target.value)}
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="rating">Rating (1–5)</Label>
                    <Input
                        id="rating"
                        type="number"
                        min={1}
                        max={5}
                        value={form.data.rating}
                        onChange={(e) => form.setData('rating', Number(e.target.value))}
                    />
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
                <div className="space-y-2">
                    <Label htmlFor="photo">Photo</Label>
                    <Input
                        id="photo"
                        type="file"
                        accept="image/*"
                        onChange={(e) => form.setData('photo', e.target.files?.[0] ?? null)}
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
