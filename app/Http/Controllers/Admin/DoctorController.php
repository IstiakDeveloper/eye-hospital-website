<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Doctor;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class DoctorController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/doctors/index', [
            'doctors' => Doctor::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/doctors/form', [
            'doctor' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request, null);
        $data['slug'] = $data['slug'] ?: Str::slug($data['name']);

        if ($request->hasFile('photo')) {
            $data['photo_path'] = $request->file('photo')->store('doctors', 'public');
        }

        unset($data['photo']);
        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_published'] = $request->boolean('is_published');

        Doctor::query()->create($data);

        return redirect()->route('admin.doctors.index')->with('success', 'Doctor created.');
    }

    public function edit(Doctor $doctor): Response
    {
        return Inertia::render('admin/doctors/form', [
            'doctor' => $doctor,
        ]);
    }

    public function update(Request $request, Doctor $doctor): RedirectResponse
    {
        $data = $this->validated($request, $doctor);
        $data['slug'] = $data['slug'] ?: Str::slug($data['name']);

        if ($request->hasFile('photo')) {
            if ($doctor->photo_path && ! str_starts_with($doctor->photo_path, 'http')) {
                Storage::disk('public')->delete($doctor->photo_path);
            }
            $data['photo_path'] = $request->file('photo')->store('doctors', 'public');
        }

        unset($data['photo']);
        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_published'] = $request->boolean('is_published');

        $doctor->update($data);

        return redirect()->route('admin.doctors.index')->with('success', 'Doctor updated.');
    }

    public function destroy(Doctor $doctor): RedirectResponse
    {
        if ($doctor->photo_path && ! str_starts_with($doctor->photo_path, 'http')) {
            Storage::disk('public')->delete($doctor->photo_path);
        }
        $doctor->delete();

        return redirect()->route('admin.doctors.index')->with('success', 'Doctor deleted.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request, ?Doctor $doctor): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('doctors', 'slug')->ignore($doctor?->id)],
            'title' => ['nullable', 'string', 'max:255'],
            'bio' => ['nullable', 'string'],
            'specialties' => ['nullable', 'string', 'max:500'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'sort_order' => ['required', 'integer', 'min:0'],
            'photo' => ['nullable', 'image', 'max:4096'],
        ]);
    }
}

