import { usePage } from '@inertiajs/react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
    /** `topbar`: on gradient strip · `header`: white nav (legacy) · `footer`: dark footer */
    variant?: 'topbar' | 'header' | 'footer';
    className?: string;
};

export default function SiteSocialIcons({ variant = 'topbar', className }: Props) {
    const { site } = usePage().props;

    const hasAny = Boolean(site.social_facebook || site.social_youtube || site.social_instagram);
    if (!hasAny) {
        return null;
    }

    const linkBase =
        variant === 'topbar'
            ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-primary-foreground ring-1 ring-white/30 backdrop-blur-sm transition hover:bg-white/25 sm:h-8 sm:w-8'
            : variant === 'header'
              ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-600 shadow-sm backdrop-blur-sm transition hover:border-sky-300 hover:text-primary'
              : 'text-slate-400 transition hover:text-white';

    const iconClass =
        variant === 'topbar' ? 'h-[18px] w-[18px] sm:h-4 sm:w-4' : variant === 'header' ? 'h-[18px] w-[18px]' : 'h-5 w-5';

    return (
        <div className={cn('flex items-center gap-1.5', variant === 'footer' && 'gap-3', className)}>
            {site.social_facebook ? (
                <a
                    href={site.social_facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkBase}
                    aria-label="Facebook"
                >
                    <Facebook className={iconClass} />
                </a>
            ) : null}
            {site.social_youtube ? (
                <a
                    href={site.social_youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkBase}
                    aria-label="YouTube"
                >
                    <Youtube className={iconClass} />
                </a>
            ) : null}
            {site.social_instagram ? (
                <a
                    href={site.social_instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkBase}
                    aria-label="Instagram"
                >
                    <Instagram className={iconClass} />
                </a>
            ) : null}
        </div>
    );
}
