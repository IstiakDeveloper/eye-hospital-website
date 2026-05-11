import type { InertiaLinkProps } from '@inertiajs/react';
import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : url.url;
}

/** Stored path on the `public` disk, or an absolute http(s) URL (e.g. legacy seed rows). */
export function publicMediaUrl(path: string | null | undefined): string {
    if (path == null || path === '') {
        return '';
    }
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    return `/storage/${path.replace(/^\//, '')}`;
}
