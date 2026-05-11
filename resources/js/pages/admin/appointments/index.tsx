import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Row = {
    id: number;
    patient_name: string;
    email: string;
    phone: string;
    preferred_date: string | null;
    status: string;
    doctor: string | null;
    service: string | null;
    created_at: string;
};

type Paginator = { data: Row[] };

export default function AdminAppointmentsIndex({ appointments }: { appointments: Paginator }) {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Appointments</h1>
            <Card className="mt-6 border-slate-200">
                <CardHeader>
                    <CardTitle>Requests</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                                <th className="pb-2 pr-4">Patient</th>
                                <th className="pb-2 pr-4">Status</th>
                                <th className="pb-2 pr-4">Date</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.data.map((a) => (
                                <tr key={a.id} className="border-b border-slate-100">
                                    <td className="py-3 pr-4">
                                        <p className="font-medium">{a.patient_name}</p>
                                        <p className="text-xs text-slate-500">{a.email}</p>
                                    </td>
                                    <td className="py-3 pr-4 capitalize">{a.status}</td>
                                    <td className="py-3 pr-4 text-slate-600">{a.preferred_date ?? '—'}</td>
                                    <td className="py-3">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/admin/appointments/${a.id}/edit`}>Edit</Link>
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
}
