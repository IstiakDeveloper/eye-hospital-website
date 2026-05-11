import { Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Doctor = { id: number; name: string; slug: string; sort_order: number; is_published: boolean; is_featured: boolean };

export default function AdminDoctorsIndex({ doctors }: { doctors: Doctor[] }) {
    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-slate-900">Doctors</h1>
                <Button asChild>
                    <Link href="/admin/doctors/create">
                        <Plus className="mr-2 h-4 w-4" />
                        Add doctor
                    </Link>
                </Button>
            </div>
            <Card className="mt-6 border-slate-200">
                <CardHeader>
                    <CardTitle>All doctors</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                                <th className="pb-2 pr-4">Name</th>
                                <th className="pb-2 pr-4">Slug</th>
                                <th className="pb-2 pr-4">Featured</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {doctors.map((d) => (
                                <tr key={d.id} className="border-b border-slate-100">
                                    <td className="py-3 pr-4 font-medium">{d.name}</td>
                                    <td className="py-3 pr-4 text-slate-600">{d.slug}</td>
                                    <td className="py-3 pr-4">{d.is_featured ? 'Yes' : 'No'}</td>
                                    <td className="py-3">
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="icon" asChild>
                                                <Link href={`/admin/doctors/${d.id}/edit`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={() => {
                                                    if (confirm('Delete?')) router.delete(`/admin/doctors/${d.id}`);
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
