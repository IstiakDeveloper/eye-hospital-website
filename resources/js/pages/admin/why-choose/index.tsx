import { Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Row = { id: number; title: string; sort_order: number; is_published: boolean };

export default function AdminWhyChooseIndex({ items }: { items: Row[] }) {
    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-slate-900">Why choose us</h1>
                <Button asChild>
                    <Link href="/admin/why-choose-items/create">
                        <Plus className="mr-2 h-4 w-4" />
                        Add item
                    </Link>
                </Button>
            </div>
            <Card className="mt-6 border-slate-200">
                <CardHeader>
                    <CardTitle>Items</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                                <th className="pb-2 pr-4">Title</th>
                                <th className="pb-2 pr-4">Order</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((w) => (
                                <tr key={w.id} className="border-b border-slate-100">
                                    <td className="py-3 pr-4 font-medium">{w.title}</td>
                                    <td className="py-3 pr-4">{w.sort_order}</td>
                                    <td className="py-3">
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="icon" asChild>
                                                <Link href={`/admin/why-choose-items/${w.id}/edit`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={() => {
                                                    if (confirm('Delete?')) router.delete(`/admin/why-choose-items/${w.id}`);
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
