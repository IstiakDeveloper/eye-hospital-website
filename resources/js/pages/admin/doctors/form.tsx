import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Doctor = {
    id: number;
    name: string;
    slug: string | null;
    title: string | null;
    bio: string | null;
    specialties: string | null;
    email: string | null;
    phone: string | null;
    sort_order: number;
    is_featured: boolean;
    is_published: boolean;
};

export default function AdminDoctorForm({ doctor }: { doctor: Doctor | null }) {
    const form = useForm({
        name: doctor?.name ?? '',
        slug: doctor?.slug ?? '',
        title: doctor?.title ?? '',
        bio: doctor?.bio ?? '',
        specialties: doctor?.specialties ?? '',
        email: doctor?.email ?? '',
        phone: doctor?.phone ?? '',
        sort_order: doctor?.sort_order ?? 0,
        is_featured: doctor?.is_featured ?? false,
        is_published: doctor?.is_published ?? true,
        photo: null as File | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const opts = { forceFormData: true };
        if (doctor) {
            form.put(`/admin/doctors/${doctor.id}`, opts);
        } else {
            form.post('/admin/doctors', opts);
        }
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/doctors">← Back</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">{doctor ? 'Edit doctor' : 'New doctor'}</h1>
            <form onSubmit={submit} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="slug">Slug (optional)</Label>
                    <Input id="slug" value={form.data.slug} onChange={(e) => form.setData('slug', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <textarea
                        id="bio"
                        className="border-input flex min-h-[100px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.bio}
                        onChange={(e) => form.setData('bio', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="specialties">Specialties</Label>
                    <Input
                        id="specialties"
                        value={form.data.specialties}
                        onChange={(e) => form.setData('specialties', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" value={form.data.phone} onChange={(e) => form.setData('phone', e.target.value)} />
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
                        id="is_featured"
                        checked={form.data.is_featured}
                        onCheckedChange={(v) => form.setData('is_featured', v === true)}
                    />
                    <Label htmlFor="is_featured">Featured on homepage</Label>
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
