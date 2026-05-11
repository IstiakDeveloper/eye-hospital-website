import { Link, router } from '@inertiajs/react';
import { ImageIcon, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { publicMediaUrl } from '@/lib/utils';

type Item = { id: number; title: string | null; image_path: string; sort_order: number; is_published: boolean };

export default function AdminGalleryIndex({ items }: { items: Item[] }) {
    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-slate-900">Gallery</h1>
                <Button asChild>
                    <Link href="/admin/gallery-items/create">
                        <Plus className="mr-2 h-4 w-4" />
                        Add images
                    </Link>
                </Button>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Published images appear on the website home page and on the public{' '}
                <Link href="/gallery" className="font-medium text-primary underline-offset-2 hover:underline">
                    Gallery
                </Link>{' '}
                page. Sort order controls display sequence (lower first).
            </p>

            {items.length === 0 ? (
                <Card className="mt-8 border-dashed border-slate-300 bg-white">
                    <CardContent className="flex flex-col items-center gap-4 py-14 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                            <ImageIcon className="h-7 w-7" />
                        </div>
                        <div>
                            <p className="font-medium text-slate-900">No gallery images yet</p>
                            <p className="mt-1 max-w-md text-sm text-slate-600">
                                Upload at least one image. Mark it as published so visitors can see it on the site.
                            </p>
                        </div>
                        <Button asChild>
                            <Link href="/admin/gallery-items/create">
                                <Plus className="mr-2 h-4 w-4" />
                                Upload images
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => {
                        const src = publicMediaUrl(item.image_path);
                        return (
                            <Card key={item.id} className="overflow-hidden border-slate-200">
                                <div className="relative aspect-video bg-slate-100">
                                    {src ? (
                                        <img src={src} alt="" className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-sm text-slate-400">
                                            Missing file
                                        </div>
                                    )}
                                    <span
                                        className={
                                            item.is_published
                                                ? 'absolute right-2 top-2 rounded-full bg-emerald-600/90 px-2 py-0.5 text-xs font-medium text-white'
                                                : 'absolute right-2 top-2 rounded-full bg-slate-600/90 px-2 py-0.5 text-xs font-medium text-white'
                                        }
                                    >
                                        {item.is_published ? 'Published' : 'Draft'}
                                    </span>
                                </div>
                                <CardHeader className="py-3">
                                    <CardTitle className="text-base">{item.title || 'Untitled'}</CardTitle>
                                    <p className="text-xs text-slate-500">Sort: {item.sort_order}</p>
                                </CardHeader>
                                <CardContent className="flex gap-2 pb-4">
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={`/admin/gallery-items/${item.id}/edit`}>
                                            <Pencil className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            if (confirm('Delete this gallery image?')) {
                                                router.delete(`/admin/gallery-items/${item.id}`);
                                            }
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4 text-red-600" />
                                    </Button>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
