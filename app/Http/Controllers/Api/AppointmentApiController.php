<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\AppointmentSubmittedMail;
use App\Models\Appointment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class AppointmentApiController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'patient_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'preferred_date' => ['nullable', 'date', 'after_or_equal:today'],
            'preferred_time' => ['nullable', 'string', 'max:50'],
            'doctor_id' => ['nullable', 'exists:doctors,id'],
            'service_id' => ['nullable', 'exists:services,id'],
            'message' => ['nullable', 'string', 'max:5000'],
        ]);

        $appointment = Appointment::query()->create([
            ...$validated,
            'status' => Appointment::STATUS_PENDING,
        ]);

        $notify = config('hospital.appointment_notify_email');

        if ($notify) {
            Mail::to($notify)->queue(new AppointmentSubmittedMail($appointment));
        }

        return response()->json([
            'message' => 'Your appointment request has been received. We will contact you shortly.',
            'id' => $appointment->id,
        ], 201);
    }
}
