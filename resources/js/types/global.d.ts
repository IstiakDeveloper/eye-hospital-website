import type { Auth } from '@/types/auth';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            site: {
                hospital_name: string;
                hospital_tagline: string;
                phone_primary: string;
                phone_secondary: string;
                email: string;
                address_line: string;
                social_facebook: string;
                social_youtube: string;
                social_instagram: string;
            };
            flash: {
                success: string | null;
                error: string | null;
            };
            [key: string]: unknown;
        };
    }
}
