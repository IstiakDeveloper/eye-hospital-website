import { Link, router, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useMemo, useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { publicMediaUrl } from '@/lib/utils';

type Item = { id: number; title: string | null; image_path: string; sort_order: number; is_published: boolean };

type PageErrors = Record<string, string | string[] | undefined>;

export default function AdminGalleryForm({ item }: { item: Item | null }) {
    const { errors: pageErrors } = usePage<{ errors: PageErrors }>().props;

    const [bulkFiles, setBulkFiles] = useState<File[]>([]);
    const [bulkPublished, setBulkPublished] = useState(true);
    const [bulkProcessing, setBulkProcessing] = useState(false);

    const bulkImageErrorMessages = useMemo(() => {
        const e = pageErrors ?? {};
        const out: string[] = [];
        for (const [key, message] of Object.entries(e)) {
            if (key !== 'images' && !key.startsWith('images.')) {
                continue;
            }
            if (Array.isArray(message)) {
                out.push(...message.filter(Boolean));
            } else if (message) {
                out.push(message);
            }
        }
        return out;
    }, [pageErrors]);

    const form = useForm({
        title: item?.title ?? '',
        sort_order: item?.sort_order ?? 0,
        is_published: item?.is_published ?? true,
        image: null as File | null,
    });

    const submitEdit: FormEventHandler = (e) => {
        e.preventDefault();
        if (!item) {
            return;
        }
        form.put(`/admin/gallery-items/${item.id}`, { forceFormData: true });
    };

    const submitBulk: FormEventHandler = (e) => {
        e.preventDefault();
        if (bulkFiles.length === 0) {
            return;
        }
        const fd = new FormData();
        bulkFiles.forEach((f) => {
            fd.append('images[]', f);
        });
        fd.append('is_published', bulkPublished ? '1' : '0');
        setBulkProcessing(true);
        router.post('/admin/gallery-items', fd, {
            forceFormData: true,
            preserveScroll: true,
            onFinish: () => setBulkProcessing(false),
        });
    };

    const currentSrc = item ? publicMediaUrl(item.image_path) : '';

    if (!item) {
        return (
            <div>
                <Button asChild variant="ghost" className="mb-4">
                    <Link href="/admin/gallery-items">← Back to gallery</Link>
                </Button>
                <h1 className="text-2xl font-bold text-slate-900">Upload images</h1>
                <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Select one or many photos at once. Titles are optional — leave them empty on upload; you can add a caption
                    later by editing an image. Sort order is set automatically after your existing photos.
                </p>
                <form onSubmit={submitBulk} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="space-y-2">
                        <Label htmlFor="images">Images</Label>
                        <Input
                            id="images"
                            type="file"
                            accept="image/*"
                            multiple
                            required
                            onChange={(e) => setBulkFiles(Array.from(e.target.files ?? []))}
                        />
                        <p className="text-xs text-slate-500">
                            Up to 20 files per upload, 6 MB each (server limit). Hold Ctrl (Windows) or Cmd (Mac) to select multiple
                            files in the file dialog.
                        </p>
                        {bulkFiles.length > 0 ? (
                            <p className="text-sm font-medium text-slate-700">
                                {bulkFiles.length} file{bulkFiles.length === 1 ? '' : 's'} selected
                            </p>
                        ) : null}
                    </div>
                    {bulkImageErrorMessages.length > 0 ? (
                        <div className="space-y-1 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                            {bulkImageErrorMessages.map((msg, i) => (
                                <p key={`${i}-${msg}`}>{msg}</p>
                            ))}
                        </div>
                    ) : null}
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="bulk_is_published"
                            checked={bulkPublished}
                            onCheckedChange={(v) => setBulkPublished(v === true)}
                        />
                        <Label htmlFor="bulk_is_published">Published (visible on website)</Label>
                    </div>
                    <Button type="submit" disabled={bulkProcessing || bulkFiles.length === 0}>
                        {bulkProcessing ? 'Uploading…' : bulkFiles.length <= 1 ? 'Upload' : `Upload ${bulkFiles.length} images`}
                    </Button>
                </form>
            </div>
        );
    }

    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/gallery-items">← Back to gallery</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">Edit image</h1>
            <form onSubmit={submitEdit} className="mt-6 max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <Label htmlFor="title">Title (optional)</Label>
                    <Input
                        id="title"
                        placeholder="Leave empty if you do not need a caption"
                        value={form.data.title}
                        onChange={(e) => form.setData('title', e.target.value)}
                    />
                    <InputError message={form.errors.title} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="sort_order">Sort order</Label>
                    <Input
                        id="sort_order"
                        type="number"
                        min={0}
                        value={form.data.sort_order}
                        onChange={(e) => form.setData('sort_order', Number(e.target.value))}
                    />
                    <InputError message={form.errors.sort_order} />
                </div>

                {currentSrc ? (
                    <div className="space-y-2">
                        <Label>Current image</Label>
                        <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                            <img src={currentSrc} alt="" className="max-h-56 w-full object-contain" />
                        </div>
                        <p className="text-xs text-slate-500">Choose a new file below only if you want to replace this image.</p>
                    </div>
                ) : null}

                <div className="space-y-2">
                    <Label htmlFor="image">Replace image (optional)</Label>
                    <Input
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => form.setData('image', e.target.files?.[0] ?? null)}
                    />
                    <InputError message={form.errors.image} />
                </div>
                <div className="flex items-center gap-2">
                    <Checkbox
                        id="is_published"
                        checked={form.data.is_published}
                        onCheckedChange={(v) => form.setData('is_published', v === true)}
                    />
                    <Label htmlFor="is_published">Published (visible on website)</Label>
                </div>
                <InputError message={form.errors.is_published} />
                <Button type="submit" disabled={form.processing}>
                    {form.processing ? 'Saving…' : 'Save'}
                </Button>
            </form>
        </div>
    );
}
