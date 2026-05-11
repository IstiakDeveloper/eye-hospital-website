import { Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Service = {
    id: number;
    title: string;
    slug: string;
    sort_order: number;
    is_published: boolean;
};

export default function AdminServicesIndex({ services }: { services: Service[] }) {
    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-slate-900">Services</h1>
                <Button asChild>
                    <Link href="/admin/services/create">
                        <Plus className="mr-2 h-4 w-4" />
                        Add service
                    </Link>
                </Button>
            </div>
            <Card className="mt-6 border-slate-200">
                <CardHeader>
                    <CardTitle>All services</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                                <th className="pb-2 pr-4">Title</th>
                                <th className="pb-2 pr-4">Slug</th>
                                <th className="pb-2 pr-4">Order</th>
                                <th className="pb-2 pr-4">Published</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {services.map((s) => (
                                <tr key={s.id} className="border-b border-slate-100">
                                    <td className="py-3 pr-4 font-medium">{s.title}</td>
                                    <td className="py-3 pr-4 text-slate-600">{s.slug}</td>
                                    <td className="py-3 pr-4">{s.sort_order}</td>
                                    <td className="py-3 pr-4">{s.is_published ? 'Yes' : 'No'}</td>
                                    <td className="py-3">
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="icon" asChild>
                                                <Link href={`/admin/services/${s.id}/edit`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={() => {
                                                    if (confirm('Delete this service?')) {
                                                        router.delete(`/admin/services/${s.id}`);
                                                    }
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4 text-red-600" />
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
