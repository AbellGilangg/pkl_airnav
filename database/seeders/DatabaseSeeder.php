<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin User',
            'username' => 'admin',
            'email' => 'admin@airnav.id',
            'phone_number' => '081234567890',
            'role' => 'admin',
            'password' => Hash::make('password'),
        ]);

        User::factory(5)->create();
    }
}