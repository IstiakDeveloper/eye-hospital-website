<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\BlogPost;
use App\Models\ContactMessage;
use App\Models\Doctor;
use App\Models\Service;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('admin/dashboard', [
            'counts' => [
                'appointments_pending' => Appointment::query()->where('status', Appointment::STATUS_PENDING)->count(),
                'appointments_total' => Appointment::query()->count(),
                'contact_unread' => ContactMessage::query()->whereNull('read_at')->count(),
                'doctors' => Doctor::query()->count(),
                'services' => Service::query()->count(),
                'blog_posts' => BlogPost::query()->count(),
            ],
        ]);
    }
}
