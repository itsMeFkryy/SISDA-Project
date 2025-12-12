<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Role;
use App\Models\AlumniProfile;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Email atau Password salah.'
            ], 401);
        }

        $user = User::where('email', $request->email)
                    ->with(['role', 'alumniProfile']) 
                    ->first();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login Berhasil',
            'token' => $token,
            'user' => $user
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logout Berhasil']);
    }

    public function register(Request $request)
    {
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|unique:users',
        'password' => 'required|string|min:6|confirmed',
        'nim' => 'required|string|unique:alumni_profiles', 
        'prodi' => 'required|string',
        'graduation_year' => 'required|numeric',
    ]);

    $role = Role::where('name', 'alumni')->first();

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role_id' => $role->id,
        'photo_url' => 'https://ui-avatars.com/api/?name=' . urlencode($request->name)
    ]);

    AlumniProfile::create([
        'user_id' => $user->id,
        'nim' => $request->nim,
        'prodi' => $request->prodi,
        'graduation_year' => $request->graduation_year,
        'status' => 'verified' 
    ]);

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Registrasi berhasil! Data alumni tersimpan.',
        'access_token' => $token,
        'token_type' => 'Bearer',
        'user' => $user
    ], 201);
    }

    public function me(Request $request)
    {
        return response()->json($request->user()->load(['role', 'alumniProfile']));
    }
}