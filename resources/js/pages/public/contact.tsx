import { FormEvent, useState } from 'react';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import axios from '@/lib/axios';
import { toast } from 'sonner';

type Seo = { title: string; description?: string | null };
type Settings = {
    map_embed_html: string;
    address_line: string;
    phone_primary: string;
    phone_secondary: string;
    email: string;
};

export default function Contact({ settings, seo }: { settings: Settings; seo: Seo }) {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

    async function submit(e: FormEvent) {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/v1/contact', {
                name: form.name,
                email: form.email,
                phone: form.phone || null,
                message: form.message,
            });
            toast.success('Message sent successfully.');
            setForm({ name: '', email: '', phone: '', message: '' });
        } catch {
            toast.error('Could not send message. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto max-w-6xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">Contact us</h1>
                <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
                    Visit us in Naogaon or send a message — we respond as soon as possible.
                </p>
                <div className="mt-10 grid gap-8 sm:mt-12 sm:gap-10 lg:grid-cols-2">
                    <div className="min-h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:min-h-[300px] sm:rounded-2xl">
                        {settings.map_embed_html ? (
                            <div className="h-full min-h-[240px] w-full sm:min-h-[300px] [&_iframe]:h-full [&_iframe]:min-h-[240px] [&_iframe]:w-full sm:[&_iframe]:min-h-[300px]">
                                <div dangerouslySetInnerHTML={{ __html: settings.map_embed_html }} />
                            </div>
                        ) : (
                            <div className="flex h-full min-h-[240px] items-center justify-center text-slate-500 sm:min-h-[300px]">
                                Map
                            </div>
                        )}
                    </div>
                    <div>
                        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6">
                            <h2 className="text-lg font-semibold text-slate-900">Send a message</h2>
                            <form onSubmit={submit} className="mt-6 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        id="name"
                                        required
                                        value={form.name}
                                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        value={form.email}
                                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        value={form.phone}
                                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Message</Label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={4}
                                        className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex w-full rounded-md border px-3 py-2 text-sm shadow-xs focus-visible:ring-[3px] focus-visible:outline-none"
                                        value={form.message}
                                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? 'Sending…' : 'Submit'}
                                </Button>
                            </form>
                        </div>
                        <div className="mt-8 space-y-2 text-sm text-slate-600">
                            <p>{settings.address_line}</p>
                            <p>Phone: {settings.phone_primary}</p>
                            {settings.phone_secondary ? <p>{settings.phone_secondary}</p> : null}
                            <p>Email: {settings.email}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
