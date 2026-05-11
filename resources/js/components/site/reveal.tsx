import { cn } from '@/lib/utils';
import { type ReactNode, useEffect, useLayoutEffect, useRef } from 'react';

function revealIfInView(el: HTMLElement): boolean {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const margin = 80;
    return rect.top < vh + margin && rect.bottom > -margin;
}

export function Reveal({
    children,
    className,
    delayMs = 0,
}: {
    children: ReactNode;
    className?: string;
    delayMs?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (el && revealIfInView(el)) {
            el.classList.add('reveal-visible');
        }
    }, []);

    useEffect(() => {
        const el = ref.current;
        if (!el) {
            return;
        }

        if (el.classList.contains('reveal-visible')) {
            return;
        }

        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    el.classList.add('reveal-visible');
                    obs.disconnect();
                }
            },
            { threshold: 0.01, rootMargin: '0px 0px 120px 0px' },
        );

        obs.observe(el);

        return () => obs.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={cn('reveal-on-scroll', className)}
            style={{ transitionDelay: `${delayMs}ms` }}
        >
            {children}
        </div>
    );
}
