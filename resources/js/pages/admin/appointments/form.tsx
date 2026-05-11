import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Appointment = {
    id: number;
    patient_name: string;
    email: string;
    phone: string;
    preferred_date: string | null;
    preferred_time: string | null;
    message: string | null;
    status: string;
    admin_notes: string | null;
    doctor: { name: string } | null;
    service: { title: string } | null;
};

const statuses = ['pending', 'confirmed', 'cancelled', 'completed'];

export default function AdminAppointmentForm({ appointment }: { appointment: Appointment }) {
    const form = useForm({
        status: appointment.status,
        admin_notes: appointment.admin_notes ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        form.put(`/admin/appointments/${appointment.id}`);
    };

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/appointments">← Back</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">Appointment #{appointment.id}</h1>
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
                <p>
                    <span className="font-medium">Patient:</span> {appointment.patient_name}
                </p>
                <p className="mt-1">
                    <span className="font-medium">Email:</span> {appointment.email}
                </p>
                <p className="mt-1">
                    <span className="font-medium">Phone:</span> {appointment.phone}
                </p>
                <p className="mt-1">
                    <span className="font-medium">Preferred:</span> {appointment.preferred_date ?? '—'}{' '}
                    {appointment.preferred_time ?? ''}
                </p>
                {appointment.doctor ? (
                    <p className="mt-1">
                        <span className="font-medium">Doctor:</span> {appointment.doctor.name}
                    </p>
                ) : null}
                {appointment.service ? (
                    <p className="mt-1">
                        <span className="font-medium">Service:</span> {appointment.service.title}
                    </p>
                ) : null}
                {appointment.message ? (
                    <p className="mt-3 whitespace-pre-line">
                        <span className="font-medium">Message:</span>
                        <br />
                        {appointment.message}
                    </p>
                ) : null}
            </div>
            <form onSubmit={submit} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label>Status</Label>
                    <Select value={form.data.status} onValueChange={(v) => form.setData('status', v)}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {statuses.map((s) => (
                                <SelectItem key={s} value={s}>
                                    {s}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="admin_notes">Admin notes</Label>
                    <textarea
                        id="admin_notes"
                        rows={5}
                        className="border-input bg-background flex w-full rounded-md border px-3 py-2 text-sm shadow-xs"
                        value={form.data.admin_notes}
                        onChange={(e) => form.setData('admin_notes', e.target.value)}
                    />
                </div>
                <Button type="submit" disabled={form.processing}>
                    Update
                </Button>
            </form>
        </div>
    );
}
