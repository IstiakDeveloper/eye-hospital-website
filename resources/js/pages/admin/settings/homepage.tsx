import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Values = {
    hero_title: string;
    hero_subtitle: string;
    hero_image_url: string;
    intro_title: string;
    intro_body: string;
    emergency_title: string;
    emergency_body: string;
    emergency_phone: string;
};

export default function AdminHomepageSettings({ values }: { values: Values }) {
    const form = useForm({
        hero_title: values.hero_title ?? '',
        hero_subtitle: values.hero_subtitle ?? '',
        hero_image_url: values.hero_image_url ?? '',
        intro_title: values.intro_title ?? '',
        intro_body: values.intro_body ?? '',
        emergency_title: values.emergency_title ?? '',
        emergency_body: values.emergency_body ?? '',
        emergency_phone: values.emergency_phone ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        form.put('/admin/settings/homepage');
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/dashboard">← Dashboard</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">Homepage content</h1>
            <form onSubmit={submit} className="mt-6 max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="hero_title">Hero title</Label>
                    <Input id="hero_title" value={form.data.hero_title} onChange={(e) => form.setData('hero_title', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="hero_subtitle">Hero subtitle</Label>
                    <Input
                        id="hero_subtitle"
                        value={form.data.hero_subtitle}
                        onChange={(e) => form.setData('hero_subtitle', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="hero_image_url">Hero image URL</Label>
                    <Input
                        id="hero_image_url"
                        value={form.data.hero_image_url}
                        onChange={(e) => form.setData('hero_image_url', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="intro_title">Introduction title</Label>
                    <Input id="intro_title" value={form.data.intro_title} onChange={(e) => form.setData('intro_title', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="intro_body">Introduction body (HTML)</Label>
                    <textarea
                        id="intro_body"
                        className="border-input flex min-h-[120px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.intro_body}
                        onChange={(e) => form.setData('intro_body', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="emergency_title">Emergency strip title</Label>
                    <Input
                        id="emergency_title"
                        value={form.data.emergency_title}
                        onChange={(e) => form.setData('emergency_title', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="emergency_body">Emergency strip body</Label>
                    <textarea
                        id="emergency_body"
                        className="border-input flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.emergency_body}
                        onChange={(e) => form.setData('emergency_body', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="emergency_phone">Emergency phone</Label>
                    <Input
                        id="emergency_phone"
                        value={form.data.emergency_phone}
                        onChange={(e) => form.setData('emergency_phone', e.target.value)}
                    />
                </div>
                <Button type="submit" disabled={form.processing}>
                    Save
                </Button>
            </form>
        </div>
    );
}
