import { Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Post = { id: number; title: string; slug: string; is_published: boolean; published_at: string | null };

export default function AdminBlogIndex({ posts }: { posts: Post[] }) {
    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-slate-900">Blog</h1>
                <Button asChild>
                    <Link href="/admin/blog-posts/create">
                        <Plus className="mr-2 h-4 w-4" />
                        New article
                    </Link>
                </Button>
            </div>
            <Card className="mt-6 border-slate-200">
                <CardHeader>
                    <CardTitle>Articles</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500">
                                <th className="pb-2 pr-4">Title</th>
                                <th className="pb-2 pr-4">Published</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {posts.map((p) => (
                                <tr key={p.id} className="border-b border-slate-100">
                                    <td className="py-3 pr-4 font-medium">{p.title}</td>
                                    <td className="py-3 pr-4">{p.is_published ? (p.published_at ?? '—') : 'No'}</td>
                                    <td className="py-3">
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="icon" asChild>
                                                <Link href={`/admin/blog-posts/${p.id}/edit`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={() => {
                                                    if (confirm('Delete?')) router.delete(`/admin/blog-posts/${p.id}`);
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
