<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentController extends Controller
{
    public function index(): Response
    {
        $appointments = Appointment::query()
            ->with(['doctor:id,name', 'service:id,title'])
            ->orderByDesc('created_at')
            ->paginate(20)
            ->through(fn (Appointment $a) => [
                'id' => $a->id,
                'patient_name' => $a->patient_name,
                'email' => $a->email,
                'phone' => $a->phone,
                'preferred_date' => $a->preferred_date?->format('Y-m-d'),
                'preferred_time' => $a->preferred_time,
                'status' => $a->status,
                'doctor' => $a->doctor?->name,
                'service' => $a->service?->title,
                'created_at' => $a->created_at->toIso8601String(),
            ]);

        return Inertia::render('admin/appointments/index', [
            'appointments' => $appointments,
        ]);
    }

    public function edit(Appointment $appointment): Response
    {
        $appointment->load(['doctor:id,name', 'service:id,title']);

        return Inertia::render('admin/appointments/form', [
            'appointment' => $appointment,
        ]);
    }

    public function update(Request $request, Appointment $appointment): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', 'string', 'in:'.implode(',', [
                Appointment::STATUS_PENDING,
                Appointment::STATUS_CONFIRMED,
                Appointment::STATUS_CANCELLED,
                Appointment::STATUS_COMPLETED,
            ])],
            'admin_notes' => ['nullable', 'string', 'max:10000'],
        ]);

        $appointment->update($data);

        return redirect()->route('admin.appointments.index')->with('success', 'Appointment updated.');
    }

    public function destroy(Appointment $appointment): RedirectResponse
    {
        $appointment->delete();

        return redirect()->route('admin.appointments.index')->with('success', 'Appointment deleted.');
    }
}
