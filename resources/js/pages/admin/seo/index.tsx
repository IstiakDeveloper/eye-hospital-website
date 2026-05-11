import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Page = {
    id: number;
    page_key: string;
    meta_title: string | null;
    meta_description: string | null;
};

export default function AdminSeoIndex({ pages }: { pages: Page[] }) {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900">SEO pages</h1>
            <Card className="mt-6 border-slate-200">
                <CardHeader>
                    <CardTitle>Meta for each route key</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                                <th className="pb-2 pr-4">Page key</th>
                                <th className="pb-2 pr-4">Meta title</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {pages.map((p) => (
                                <tr key={p.id} className="border-b border-slate-100">
                                    <td className="py-3 pr-4 font-mono text-xs">{p.page_key}</td>
                                    <td className="py-3 pr-4">{p.meta_title ?? '—'}</td>
                                    <td className="py-3">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/admin/seo/${p.id}/edit`}>Edit</Link>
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
