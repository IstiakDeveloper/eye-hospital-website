<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageMail;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactApiController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $message = ContactMessage::query()->create($validated);

        $notify = config('hospital.contact_notify_email');

        if ($notify) {
            Mail::to($notify)->queue(new ContactMessageMail($message));
        }

        return response()->json([
            'message' => 'Thank you for contacting us. Your message has been delivered.',
            'id' => $message->id,
        ], 201);
    }
}
