<x-mail::message>
# New appointment request

**Patient:** {{ $appointment->patient_name }}

**Email:** {{ $appointment->email }}

**Phone:** {{ $appointment->phone }}

@if($appointment->preferred_date)
**Preferred date:** {{ $appointment->preferred_date->format('Y-m-d') }}
@endif

@if($appointment->preferred_time)
**Preferred time:** {{ $appointment->preferred_time }}
@endif

@if($appointment->message)
**Message:**

{{ $appointment->message }}
@endif

<x-mail::button :url="url('/admin/appointments/'.$appointment->id.'/edit')">
View in admin panel
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
