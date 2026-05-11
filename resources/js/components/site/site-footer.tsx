import { Link, usePage } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import SiteSocialIcons from '@/components/site/site-social-icons';

export default function SiteFooter() {
    const { site } = usePage<{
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
    }>().props;

    return (
        <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
            <div className="mx-auto grid max-w-6xl gap-8 px-3 py-10 sm:gap-10 sm:px-4 sm:py-12 md:grid-cols-3">
                <div>
                    <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="" className="h-10 w-auto brightness-0 invert" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {site.hospital_tagline || 'Modern eye care with a compassionate team.'}
                    </p>
                </div>
                <div className="space-y-3 text-sm">
                    <p className="font-semibold text-white">Contact</p>
                    {site.address_line ? (
                        <p className="flex gap-2 break-words text-slate-400">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                            <span>{site.address_line}</span>
                        </p>
                    ) : null}
                    {site.phone_primary ? (
                        <p className="flex items-center gap-2 text-slate-400">
                            <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                            <a
                                href={`tel:${site.phone_primary.replace(/\s/g, '')}`}
                                className="min-h-10 break-all py-1 hover:text-white"
                            >
                                {site.phone_primary}
                            </a>
                        </p>
                    ) : null}
                    {site.phone_secondary ? (
                        <p className="flex items-center gap-2 text-slate-400">
                            <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                            <a
                                href={`tel:${site.phone_secondary.replace(/\s/g, '')}`}
                                className="min-h-10 break-all py-1 hover:text-white"
                            >
                                {site.phone_secondary}
                            </a>
                        </p>
                    ) : null}
                    {site.email ? (
                        <p className="flex items-start gap-2 text-slate-400">
                            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                            <a href={`mailto:${site.email}`} className="min-h-10 break-all py-1 hover:text-white">
                                {site.email}
                            </a>
                        </p>
                    ) : null}
                </div>
                <div>
                    <p className="font-semibold text-white">Explore</p>
                    <ul className="mt-3 space-y-1 text-sm sm:space-y-2">
                        <li>
                            <Link href="/services" className="block rounded-md py-2 text-slate-400 hover:bg-white/5 hover:text-white">
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/doctors"
                                className="block rounded-md py-2 text-slate-400 hover:bg-white/5 hover:text-white"
                            >
                                Doctors
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/gallery"
                                className="block rounded-md py-2 text-slate-400 hover:bg-white/5 hover:text-white"
                            >
                                Gallery
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/appointment"
                                className="block rounded-md py-2 text-slate-400 hover:bg-white/5 hover:text-white"
                            >
                                Appointment
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/privacy-policy"
                                className="block rounded-md py-2 text-slate-400 hover:bg-white/5 hover:text-white"
                            >
                                Privacy policy
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/terms-and-conditions"
                                className="block rounded-md py-2 text-slate-400 hover:bg-white/5 hover:text-white"
                            >
                                Terms & conditions
                            </Link>
                        </li>
                    </ul>
                    <SiteSocialIcons variant="footer" className="mt-4" />
                </div>
            </div>
            <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
                © {new Date().getFullYear()} {site.hospital_name}. All rights reserved.
            </div>
        </footer>
    );
}
