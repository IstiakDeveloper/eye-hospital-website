<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->delete();

        $admin = new User([
            'name' => 'Hospital Administrator',
            'email' => 'admin@mousumieyehospital.com',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);
        $admin->is_admin = true;
        $admin->save();

        $this->call(HospitalContentSeeder::class);
    }
}
