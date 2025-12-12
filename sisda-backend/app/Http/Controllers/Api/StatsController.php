<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\AlumniProfile;
use Illuminate\Support\Facades\DB;

class StatsController extends Controller
{
    public function index()
    {
        $totalAlumni = User::whereHas('role', function($q) {
            $q->where('name', 'alumni');
        })->count();

        $workingAlumni = AlumniProfile::whereNotNull('current_job')
            ->where('current_job', '!=', '')
            ->count();

        $newAlumni = User::whereHas('role', function($q) {
            $q->where('name', 'alumni');
        })->whereMonth('created_at', now()->month)
          ->whereYear('created_at', now()->year)
          ->count();

        $chartGraduation = AlumniProfile::select('graduation_year', DB::raw('count(*) as total'))
            ->whereNotNull('graduation_year')
            ->groupBy('graduation_year')
            ->orderBy('graduation_year', 'asc')
            ->limit(5)
            ->pluck('total', 'graduation_year');

        $jobStats = [
            'Bekerja' => $workingAlumni,
            'Belum Bekerja' => $totalAlumni - $workingAlumni
        ];

        return response()->json([
            'total' => $totalAlumni,
            'working' => $workingAlumni,
            'new_this_month' => $newAlumni,
            'chart_graduation' => $chartGraduation, 
            'chart_job' => $jobStats 
        ]);
    }
}