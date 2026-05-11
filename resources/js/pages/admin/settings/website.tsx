import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Values = {
    hospital_name: string;
    hospital_tagline: string;
    address_line: string;
    phone_primary: string;
    phone_secondary: string;
    email: string;
    map_embed_html: string;
    social_facebook: string;
    social_youtube: string;
    social_instagram: string;
    robots_txt: string;
    about_page_body: string;
};

export default function AdminWebsiteSettings({ values }: { values: Values }) {
    const form = useForm({
        hospital_name: values.hospital_name ?? '',
        hospital_tagline: values.hospital_tagline ?? '',
        address_line: values.address_line ?? '',
        phone_primary: values.phone_primary ?? '',
        phone_secondary: values.phone_secondary ?? '',
        email: values.email ?? '',
        map_embed_html: values.map_embed_html ?? '',
        social_facebook: values.social_facebook ?? '',
        social_youtube: values.social_youtube ?? '',
        social_instagram: values.social_instagram ?? '',
        robots_txt: values.robots_txt ?? '',
        about_page_body: values.about_page_body ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        form.put('/admin/settings/website');
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/dashboard">← Dashboard</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">Website & contact</h1>
            <p className="mt-1 text-sm text-slate-600">
                Edit{' '}
                <Link href="/admin/static-pages/privacy-policy/edit" className="text-primary underline">
                    Privacy
                </Link>{' '}
                and{' '}
                <Link href="/admin/static-pages/terms-and-conditions/edit" className="text-primary underline">
                    Terms
                </Link>
                .
            </p>
            <form onSubmit={submit} className="mt-6 max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="hospital_name">Hospital name</Label>
                    <Input
                        id="hospital_name"
                        value={form.data.hospital_name}
                        onChange={(e) => form.setData('hospital_name', e.target.value)}
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="hospital_tagline">Tagline</Label>
                    <Input
                        id="hospital_tagline"
                        value={form.data.hospital_tagline}
                        onChange={(e) => form.setData('hospital_tagline', e.target.value)}
                        placeholder="Shown in the site header top bar when set"
                    />
                    <p className="text-xs text-slate-500">
                        If empty, the top bar shows your primary phone (or a short welcome line). Social icons use the URLs
                        below.
                    </p>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="address_line">Address</Label>
                    <Input id="address_line" value={form.data.address_line} onChange={(e) => form.setData('address_line', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone_primary">Primary phone</Label>
                    <Input
                        id="phone_primary"
                        value={form.data.phone_primary}
                        onChange={(e) => form.setData('phone_primary', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone_secondary">Secondary phone</Label>
                    <Input
                        id="phone_secondary"
                        value={form.data.phone_secondary}
                        onChange={(e) => form.setData('phone_secondary', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="map_embed_html">Google Maps embed (iframe HTML)</Label>
                    <textarea
                        id="map_embed_html"
                        className="border-input flex min-h-[100px] w-full rounded-md border px-3 py-2 text-sm font-mono text-xs"
                        value={form.data.map_embed_html}
                        onChange={(e) => form.setData('map_embed_html', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="social_facebook">Facebook URL</Label>
                    <Input
                        id="social_facebook"
                        value={form.data.social_facebook}
                        onChange={(e) => form.setData('social_facebook', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="social_youtube">YouTube URL</Label>
                    <Input id="social_youtube" value={form.data.social_youtube} onChange={(e) => form.setData('social_youtube', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="social_instagram">Instagram URL</Label>
                    <Input
                        id="social_instagram"
                        value={form.data.social_instagram}
                        onChange={(e) => form.setData('social_instagram', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="robots_txt">Custom robots.txt (optional)</Label>
                    <textarea
                        id="robots_txt"
                        className="border-input flex min-h-[100px] w-full rounded-md border px-3 py-2 text-sm font-mono text-xs"
                        value={form.data.robots_txt}
                        onChange={(e) => form.setData('robots_txt', e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="about_page_body">About page body (HTML)</Label>
                    <textarea
                        id="about_page_body"
                        className="border-input flex min-h-[160px] w-full rounded-md border px-3 py-2 text-sm"
                        value={form.data.about_page_body}
                        onChange={(e) => form.setData('about_page_body', e.target.value)}
                    />
                </div>
                <Button type="submit" disabled={form.processing}>
                    Save
                </Button>
            </form>
        </div>
    );
}
