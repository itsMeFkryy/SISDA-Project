<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\AlumniProfile;
use App\Models\Role;                
use Illuminate\Support\Facades\Hash;

class AlumniController extends Controller
{
    public function index(Request $request)
{
    $query = User::whereHas('role', function($q) {
        $q->where('name', 'alumni');
    })->with('alumniProfile');

    if ($request->search) {
        $query->where(function($q) use ($request) {
            $q->where('name', 'ilike', "%{$request->search}%")
              ->orWhereHas('alumniProfile', function($subQ) use ($request) {
                  $subQ->where('nim', 'like', "%{$request->search}%");
              });
        });
    }

    if ($request->prodi) {
        $query->whereHas('alumniProfile', function($q) use ($request) {
            $q->where('prodi', $request->prodi);
        });
    }

    return response()->json($query->latest()->paginate(12));
}

    public function updateProfile(Request $request)
    {
        $user = auth()->user();

        $user->update(['name' => $request->name]);

        $user->alumniProfile()->updateOrCreate(
            ['user_id' => $user->id],
            [
                'phone' => $request->phone,
                'nim' => $request->nim,
                'graduation_year' => $request->graduation_year,
                'prodi' => $request->prodi,
                'address' => $request->address,
                'current_job' => $request->current_job,
                'company' => $request->company,
                'latitude' => $request->latitude,
                'longitude' => $request->longitude,
            ]
        );

        return response()->json(['message' => 'Profil berhasil diperbarui']);
    }

    public function getMapData()
    {
        $data = AlumniProfile::whereNotNull('latitude')
                ->with('user:id,name,photo_url')
                ->get();
        return response()->json($data);
    }

    public function show($id)
    {
        $user = User::with('alumniProfile')->find($id);

        if (!$user) {
            return response()->json(['message' => 'Alumni tidak ditemukan'], 404);
        }

        return response()->json($user);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'nim' => 'required|unique:alumni_profiles',
            'prodi' => 'required'
        ]);

        $roleAlumni = Role::where('name', 'alumni')->first();
        
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make('password123'), 
            'role_id' => $roleAlumni->id,
        ]);

        $user->alumniProfile()->create([
            'nim' => $request->nim,
            'prodi' => $request->prodi,
            'graduation_year' => $request->graduation_year,
            'status' => 'verified' 
        ]);

        return response()->json(['message' => 'Alumni berhasil didaftarkan']);
    }
}