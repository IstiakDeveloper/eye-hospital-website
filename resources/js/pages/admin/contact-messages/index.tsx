import { Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Row = { id: number; name: string; email: string; read_at: string | null; created_at: string };

type Paginator = { data: Row[] };

export default function AdminContactIndex({ messages }: { messages: Paginator }) {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Contact messages</h1>
            <Card className="mt-6 border-slate-200">
                <CardHeader>
                    <CardTitle>Inbox</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                                <th className="pb-2 pr-4">From</th>
                                <th className="pb-2 pr-4">Read</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {messages.data.map((m) => (
                                <tr key={m.id} className="border-b border-slate-100">
                                    <td className="py-3 pr-4">
                                        <p className="font-medium">{m.name}</p>
                                        <p className="text-xs text-slate-500">{m.email}</p>
                                    </td>
                                    <td className="py-3 pr-4">{m.read_at ? 'Yes' : 'No'}</td>
                                    <td className="py-3">
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href={`/admin/contact-messages/${m.id}`}>Open</Link>
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    if (confirm('Delete?')) router.delete(`/admin/contact-messages/${m.id}`);
                                                }}
                                            >
                                                Delete
                                            </Button>
                                        </div>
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
