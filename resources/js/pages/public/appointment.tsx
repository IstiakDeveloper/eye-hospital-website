import { Link } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import SeoHead from '@/components/site/seo-head';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import axios from '@/lib/axios';
import { toast } from 'sonner';

type Seo = { title: string; description?: string | null };

export default function Appointment({
    doctors,
    services,
    seo,
}: {
    doctors: { id: number; name: string }[];
    services: { id: number; title: string }[];
    seo: Seo;
}) {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        patient_name: '',
        email: '',
        phone: '',
        preferred_date: '',
        preferred_time: '',
        doctor_id: '__any__',
        service_id: '__any__',
        message: '',
    });

    async function submit(e: FormEvent) {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/v1/appointments', {
                patient_name: form.patient_name,
                email: form.email,
                phone: form.phone,
                preferred_date: form.preferred_date || null,
                preferred_time: form.preferred_time || null,
                doctor_id: form.doctor_id === '__any__' ? null : Number(form.doctor_id),
                service_id: form.service_id === '__any__' ? null : Number(form.service_id),
                message: form.message || null,
            });
            toast.success('Request received. We will contact you soon.');
            setForm({
                patient_name: '',
                email: '',
                phone: '',
                preferred_date: '',
                preferred_time: '',
                doctor_id: '__any__',
                service_id: '__any__',
                message: '',
            });
        } catch {
            toast.error('Something went wrong. Please try again or call us directly.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <SeoHead seo={seo} />
            <div className="mx-auto w-full max-w-xl px-3 py-12 sm:px-4 sm:py-16 md:py-20">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Book an appointment</h1>
                <p className="mt-3 text-slate-600">
                    Submit your details and preferred visit time. Our team will confirm by phone or email.
                </p>
                <form
                    onSubmit={submit}
                    className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6"
                >
                    <div className="space-y-2">
                        <Label htmlFor="patient_name">Full name</Label>
                        <Input
                            id="patient_name"
                            required
                            value={form.patient_name}
                            onChange={(e) => setForm((f) => ({ ...f, patient_name: e.target.value }))}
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
                            required
                            value={form.phone}
                            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="preferred_date">Preferred date</Label>
                            <Input
                                id="preferred_date"
                                type="date"
                                value={form.preferred_date}
                                onChange={(e) => setForm((f) => ({ ...f, preferred_date: e.target.value }))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="preferred_time">Preferred time</Label>
                            <Input
                                id="preferred_time"
                                placeholder="e.g. Morning"
                                value={form.preferred_time}
                                onChange={(e) => setForm((f) => ({ ...f, preferred_time: e.target.value }))}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Doctor (optional)</Label>
                        <Select value={form.doctor_id} onValueChange={(v) => setForm((f) => ({ ...f, doctor_id: v }))}>
                            <SelectTrigger>
                                <SelectValue placeholder="Any available" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="__any__">Any available</SelectItem>
                                {doctors.map((d) => (
                                    <SelectItem key={d.id} value={String(d.id)}>
                                        {d.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Service (optional)</Label>
                        <Select value={form.service_id} onValueChange={(v) => setForm((f) => ({ ...f, service_id: v }))}>
                            <SelectTrigger>
                                <SelectValue placeholder="General consultation" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="__any__">General consultation</SelectItem>
                                {services.map((s) => (
                                    <SelectItem key={s.id} value={String(s.id)}>
                                        {s.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <textarea
                            id="message"
                            rows={4}
                            className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex w-full rounded-md border px-3 py-2 text-sm shadow-xs focus-visible:ring-[3px] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            value={form.message}
                            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Sending…' : 'Submit request'}
                    </Button>
                    <p className="text-center text-xs text-slate-500">
                        Prefer to call?{' '}
                        <Link href="/contact" className="text-primary underline">
                            Contact page
                        </Link>
                    </p>
                </form>
            </div>
        </>
    );
}
