<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\Doctor;
use App\Models\GalleryItem;
use App\Models\SeoPage;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\StaticPage;
use App\Models\Testimonial;
use App\Models\WhyChooseItem;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Cache;

class HospitalContentSeeder extends Seeder
{
    public function run(): void
    {
        Cache::forget('site_settings_all');

        $settings = [
            'hospital_name' => 'Mousumi Eye Hospital',
            'hospital_tagline' => 'Advanced eye hospital for perfect vision.',
            'hero_title' => 'Your eye care — we are always by your side.',
            'hero_subtitle' => 'Trusted ophthalmology, modern diagnostics, and compassionate service in Naogaon.',
            'hero_image_url' => 'https://images.unsplash.com/photo-1579684385127-1ef15d5081c8?auto=format&fit=crop&w=2000&q=80',
            'intro_title' => 'Excellence in ophthalmology',
            'intro_body' => 'Mousumi Eye Hospital combines experienced specialists, advanced equipment, and a patient-first approach. From routine vision checks to complex surgery, we are committed to safe, effective, and affordable eye care for every patient.',
            'emergency_title' => 'Urgent eye concerns?',
            'emergency_body' => 'If you experience sudden vision loss, severe eye pain, or injury, call our emergency line immediately.',
            'emergency_phone' => '01307-885566',
            'address_line' => 'Nearest Circuit House, Main Road, Naogaon Sadar, Naogaon, Bangladesh',
            'phone_primary' => '01307-885566',
            'phone_secondary' => '01334-925910',
            'email' => 'mousumieyehospital@gmail.com',
            'map_embed_html' => '<iframe src="https://www.google.com/maps?q=24.8036,88.9335&z=16&output=embed" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
            'social_facebook' => '',
            'social_youtube' => '',
            'social_instagram' => '',
            'about_page_body' => '<p>Mousumi Eye Hospital is a dedicated eye care center serving Naogaon and surrounding communities. Our team focuses on ethical treatment, clear communication, and long-term visual health.</p><p>We invest in modern diagnostics and surgical standards while keeping care accessible to families across the region.</p>',
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::setValue($key, $value);
        }

        $services = [
            ['Phaco Surgery', 'phaco-surgery', 'Modern small-incision cataract surgery for faster recovery and excellent visual outcomes.', 'Sparkles'],
            ['Glaucoma Care', 'glaucoma-care', 'Screening, monitoring, and individualized treatment plans to protect your optic nerve and vision.', 'Eye'],
            ['Eyeglasses & Optical', 'eyeglasses-optical', 'Quality lenses, frames, and professional fitting with attentive optical service.', 'Glasses'],
            ['Pharmacy', 'pharmacy', 'Prescription medications and eye care products available on-site for your convenience.', 'Pill'],
            ['On-site Pharmacy', 'on-site-pharmacy', 'Trusted formulations and guidance from our pharmacy team aligned with your treatment plan.', 'PillBottle'],
            ['Diagnostics', 'diagnostics', 'Comprehensive eye examinations and imaging to support accurate diagnosis and follow-up.', 'ClipboardList'],
        ];

        Service::query()->delete();
        foreach ($services as $i => $row) {
            Service::query()->create([
                'title' => $row[0],
                'slug' => $row[1],
                'summary' => $row[2],
                'body' => '<p>'.$row[2].'</p><p>Contact us to learn more about this service or to book a consultation with our specialists.</p>',
                'icon' => $row[3],
                'sort_order' => $i,
                'is_published' => true,
            ]);
        }

        Doctor::query()->delete();
        $doctors = [
            ['Dr. Mousumi Rahman', 'dr-mousumi-rahman', 'Chief Consultant & Ophthalmologist', 'Cataract, cornea, and comprehensive ophthalmology.', 'Cataract surgery, phacoemulsification, anterior segment'],
            ['Dr. Karim Hassan', 'dr-karim-hassan', 'Consultant Ophthalmologist', 'Glaucoma and medical retina.', 'Glaucoma management, OCT interpretation, laser therapy'],
        ];
        foreach ($doctors as $i => $d) {
            Doctor::query()->create([
                'name' => $d[0],
                'slug' => $d[1],
                'title' => $d[2],
                'bio' => $d[3].' '.$d[4].'. Dedicated to evidence-based care and patient education.',
                'specialties' => $d[4],
                'sort_order' => $i,
                'is_featured' => true,
                'is_published' => true,
            ]);
        }

        Testimonial::query()->delete();
        $quotes = [
            ['Rashida Begum', 'Patient', 'Professional staff and a very clean facility. My cataract surgery experience was smooth from start to finish.'],
            ['Abdul Matin', 'Patient', 'Clear explanations and honest guidance. I trust Mousumi Eye Hospital for my family’s eye care.'],
        ];
        foreach ($quotes as $i => $q) {
            Testimonial::query()->create([
                'name' => $q[0],
                'role' => $q[1],
                'quote' => $q[2],
                'rating' => 5,
                'sort_order' => $i,
                'is_published' => true,
            ]);
        }

        WhyChooseItem::query()->delete();
        $why = [
            ['On-site pharmacy', 'Prescriptions filled quickly with pharmacist support aligned to your treatment.', 'Pill'],
            ['Affordable care', 'Transparent pricing and options designed for local families.', 'Wallet'],
            ['Modern diagnostics', 'Accurate testing and imaging to guide safe clinical decisions.', 'Microscope'],
            ['Experienced team', 'Ophthalmologists focused on quality outcomes and compassionate service.', 'Users'],
        ];
        foreach ($why as $i => $w) {
            WhyChooseItem::query()->create([
                'title' => $w[0],
                'description' => $w[1],
                'icon' => $w[2],
                'sort_order' => $i,
                'is_published' => true,
            ]);
        }

        BlogPost::query()->delete();
        BlogPost::query()->create([
            'title' => 'Five habits for healthier eyes every day',
            'slug' => 'five-habits-healthier-eyes',
            'excerpt' => 'Simple routines that protect vision and comfort in daily life.',
            'body' => '<p>Regular breaks from screens, UV protection, balanced nutrition, adequate sleep, and scheduled eye exams form the foundation of long-term eye health.</p>',
            'is_published' => true,
            'published_at' => now()->subDays(3),
        ]);

        StaticPage::query()->updateOrCreate(
            ['slug' => 'privacy-policy'],
            [
                'title' => 'Privacy Policy',
                'body' => '<p>This website collects information you voluntarily provide through forms to schedule appointments or contact the hospital. We use this information only to respond to your requests and improve our services.</p><p>We do not sell your personal data. Technical logs may be retained for security and reliability. For questions about this policy, contact us using the details on the Contact page.</p>',
            ]
        );

        StaticPage::query()->updateOrCreate(
            ['slug' => 'terms-and-conditions'],
            [
                'title' => 'Terms & Conditions',
                'body' => '<p>By using this website you agree to use it lawfully and respectfully. Medical information provided here is general in nature and does not replace an in-person consultation.</p><p>Appointment requests submitted online are reviewed by our team; confirmation may follow by phone or email. The hospital reserves the right to update these terms at any time.</p>',
            ]
        );

        $seoKeys = [
            'home', 'about', 'services', 'doctors', 'gallery', 'appointment', 'testimonials', 'blog', 'contact', 'privacy', 'terms',
        ];
        foreach ($seoKeys as $key) {
            SeoPage::query()->updateOrCreate(
                ['page_key' => $key],
                [
                    'meta_title' => null,
                    'meta_description' => null,
                    'og_title' => null,
                    'og_description' => null,
                ]
            );
        }

        GalleryItem::query()->delete();

        $galleryImages = [
            ['Reception & waiting', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=80'],
            ['Consultation area', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80'],
            ['Modern equipment', 'https://images.unsplash.com/photo-1582719478250-c89cae464dc8?auto=format&fit=crop&w=1400&q=80'],
            ['Comfortable care', 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=80'],
        ];

        foreach ($galleryImages as $i => [$title, $url]) {
            GalleryItem::query()->create([
                'title' => $title,
                'image_path' => $url,
                'sort_order' => $i,
                'is_published' => true,
            ]);
        }
    }
}
