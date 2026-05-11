import {
    ClipboardList,
    Eye,
    Glasses,
    Microscope,
    Pill,
    PillBottle,
    Shield,
    Sparkles,
    type LucideIcon,
    Users,
    Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const map: Record<string, LucideIcon> = {
    Eye,
    Glasses,
    Pill,
    PillBottle,
    ClipboardList,
    Sparkles,
    Shield,
    Users,
    Wallet,
    Microscope,
};

export default function DynamicIcon({
    name,
    className,
}: {
    name: string;
    className?: string;
}) {
    const Icon = map[name] ?? Eye;

    return <Icon className={cn('h-6 w-6', className)} aria-hidden />;
}
