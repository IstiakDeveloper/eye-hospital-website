<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Doctor;
use App\Models\Service;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentPageController extends Controller
{
    public function __invoke(): Response
    {
        $doctors = Doctor::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get(['id', 'name']);

        $services = Service::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get(['id', 'title']);

        return Inertia::render('public/appointment', [
            'doctors' => $doctors,
            'services' => $services,
            'seo' => SeoPresenter::forPage(
                'appointment',
                'Book an Appointment',
                'Schedule your visit at Mousumi Eye Hospital. Our team will confirm your appointment.'
            ),
        ]);
    }
}
