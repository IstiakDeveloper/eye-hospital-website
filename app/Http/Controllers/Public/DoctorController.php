<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Doctor;
use App\Support\Media;
use App\Support\SeoPresenter;
use Inertia\Inertia;
use Inertia\Response;

class DoctorController extends Controller
{
    public function index(): Response
    {
        $doctors = Doctor::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Doctor $d) => [
                'id' => $d->id,
                'name' => $d->name,
                'slug' => $d->slug,
                'title' => $d->title,
                'bio' => $d->bio,
                'photo_url' => Media::url($d->photo_path),
                'specialties' => $d->specialties,
            ]);

        return Inertia::render('public/doctors/index', [
            'doctors' => $doctors,
            'seo' => SeoPresenter::forPage(
                'doctors',
                'Doctors',
                'Meet our ophthalmologists and eye care specialists at Mousumi Eye Hospital.'
            ),
        ]);
    }

    public function show(Doctor $doctor): Response
    {
        if (! $doctor->is_published) {
            abort(404);
        }

        return Inertia::render('public/doctors/show', [
            'doctor' => [
                'id' => $doctor->id,
                'name' => $doctor->name,
                'slug' => $doctor->slug,
                'title' => $doctor->title,
                'bio' => $doctor->bio,
                'photo_url' => Media::url($doctor->photo_path),
                'specialties' => $doctor->specialties,
                'email' => $doctor->email,
                'phone' => $doctor->phone,
            ],
            'seo' => SeoPresenter::forPage(
                'doctor_'.$doctor->slug,
                $doctor->name,
                $doctor->title
            ),
        ]);
    }
}
