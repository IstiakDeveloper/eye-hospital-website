<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Notification recipients (email-ready structure)
    |--------------------------------------------------------------------------
    |
    | When set, appointment and contact form submissions are queued to this
    | address using the corresponding mailable classes.
    |
    */

    'appointment_notify_email' => env('HOSPITAL_APPOINTMENT_NOTIFY_EMAIL'),

    'contact_notify_email' => env('HOSPITAL_CONTACT_NOTIFY_EMAIL'),

];
