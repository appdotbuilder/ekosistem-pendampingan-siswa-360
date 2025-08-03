<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\CounselingSession;
use App\Models\QuickConsultation;
use App\Models\StudentJournal;
use App\Models\StudentReport;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CounselingController extends Controller
{
    /**
     * Display the main dashboard based on user role.
     */
    public function index()
    {
        $user = Auth::user();
        
        switch ($user->role) {
            case 'student':
                return $this->studentDashboard();
            case 'teacher':
                return $this->teacherDashboard();
            case 'homeroom_teacher':
                return $this->homeroomTeacherDashboard();
            case 'counselor':
                return $this->counselorDashboard();
            case 'parent':
                return $this->parentDashboard();
            case 'principal':
                return $this->principalDashboard();
            default:
                return Inertia::render('dashboard', [
                    'user' => $user,
                    'role' => $user->role
                ]);
        }
    }

    /**
     * Student dashboard - Ruang Aman.
     */
    protected function studentDashboard()
    {
        $user = Auth::user();
        
        $recentSessions = CounselingSession::where('student_id', $user->id)
            ->with('counselor')
            ->latest()
            ->take(5)
            ->get();
            
        $recentJournals = StudentJournal::where('student_id', $user->id)
            ->latest('entry_date')
            ->take(5)
            ->get();
            
        $pendingConsultations = QuickConsultation::where('student_id', $user->id)
            ->where('status', 'pending')
            ->count();
            
        $availableCounselors = User::withRole('counselor')
            ->active()
            ->get(['id', 'name', 'email']);

        return Inertia::render('student/dashboard', [
            'user' => $user,
            'recentSessions' => $recentSessions,
            'recentJournals' => $recentJournals,
            'pendingConsultations' => $pendingConsultations,
            'availableCounselors' => $availableCounselors
        ]);
    }

    /**
     * Teacher dashboard - Radar Kelas.
     */
    protected function teacherDashboard()
    {
        $user = Auth::user();
        
        $myReports = StudentReport::where('reporter_id', $user->id)
            ->with(['student', 'homeroomTeacher'])
            ->latest()
            ->take(10)
            ->get();
            
        $reportStats = [
            'total' => StudentReport::where('reporter_id', $user->id)->count(),
            'pending' => StudentReport::where('reporter_id', $user->id)->where('status', 'monitoring')->count(),
            'escalated' => StudentReport::where('reporter_id', $user->id)->where('status', 'escalated_to_bk')->count(),
        ];

        return Inertia::render('teacher/dashboard', [
            'user' => $user,
            'myReports' => $myReports,
            'reportStats' => $reportStats
        ]);
    }

    /**
     * Homeroom teacher dashboard - Dasbor Pendampingan Kelas.
     */
    protected function homeroomTeacherDashboard()
    {
        $user = Auth::user();
        
        $classReports = StudentReport::where('homeroom_teacher_id', $user->id)
            ->with(['student', 'reporter', 'counselor'])
            ->latest()
            ->get();
            
        $reportsByStatus = [
            'monitoring' => $classReports->where('status', 'monitoring')->count(),
            'personal_followup' => $classReports->where('status', 'personal_followup')->count(),
            'escalated_to_bk' => $classReports->where('status', 'escalated_to_bk')->count(),
            'resolved' => $classReports->where('status', 'resolved')->count(),
        ];
        
        $reportsByCategory = [
            'academic' => $classReports->where('category', 'academic')->count(),
            'social' => $classReports->where('category', 'social')->count(),
            'behavioral' => $classReports->where('category', 'behavioral')->count(),
        ];

        return Inertia::render('homeroom-teacher/dashboard', [
            'user' => $user,
            'classReports' => $classReports,
            'reportsByStatus' => $reportsByStatus,
            'reportsByCategory' => $reportsByCategory
        ]);
    }

    /**
     * Counselor dashboard - Pusat Kendali Konseling.
     */
    protected function counselorDashboard()
    {
        $user = Auth::user();
        
        $pendingSessions = CounselingSession::where('counselor_id', $user->id)
            ->where('status', 'requested')
            ->with('student')
            ->get();
            
        $escalatedCases = StudentReport::where('counselor_id', $user->id)
            ->where('status', 'escalated_to_bk')
            ->with(['student', 'reporter', 'homeroomTeacher'])
            ->latest()
            ->get();
            
        $pendingConsultations = QuickConsultation::where('counselor_id', $user->id)
            ->where('status', 'pending')
            ->latest()
            ->get();
            
        $sharedJournals = StudentJournal::where('shared_with_counselor', true)
            ->with('student')
            ->latest('shared_at')
            ->take(10)
            ->get();

        return Inertia::render('counselor/dashboard', [
            'user' => $user,
            'pendingSessions' => $pendingSessions,
            'escalatedCases' => $escalatedCases,
            'pendingConsultations' => $pendingConsultations,
            'sharedJournals' => $sharedJournals
        ]);
    }

    /**
     * Parent dashboard - Jendela Kemitraan.
     */
    protected function parentDashboard()
    {
        $user = Auth::user();
        
        // Get children and accessible cases
        $accessibleData = \DB::table('parent_access')
            ->where('parent_id', $user->id)
            ->where('status', 'accepted')
            ->join('users', 'parent_access.student_id', '=', 'users.id')
            ->select('parent_access.*', 'users.name as student_name')
            ->get();
            
        $caseIds = $accessibleData->pluck('accessible_cases')->flatten()->unique();
        
        $accessibleCases = StudentReport::whereIn('id', $caseIds)
            ->with(['student', 'counselor'])
            ->get();

        return Inertia::render('parent/dashboard', [
            'user' => $user,
            'children' => $accessibleData,
            'accessibleCases' => $accessibleCases
        ]);
    }

    /**
     * Principal dashboard - Dasbor Strategis Sekolah.
     */
    protected function principalDashboard()
    {
        // Aggregate anonymous statistics
        $totalReports = StudentReport::count();
        $reportsByCategory = StudentReport::selectRaw('category, count(*) as count')
            ->groupBy('category')
            ->get();
            
        $reportsByStatus = StudentReport::selectRaw('status, count(*) as count')
            ->groupBy('status')
            ->get();
            
        $monthlyTrends = StudentReport::selectRaw('DATE_FORMAT(created_at, "%Y-%m") as month, count(*) as count')
            ->groupBy('month')
            ->orderBy('month')
            ->take(12)
            ->get();
            
        $counselorWorkload = CounselingSession::selectRaw('counselor_id, count(*) as sessions')
            ->groupBy('counselor_id')
            ->with('counselor:id,name')
            ->get();

        return Inertia::render('principal/dashboard', [
            'user' => Auth::user(),
            'statistics' => [
                'totalReports' => $totalReports,
                'reportsByCategory' => $reportsByCategory,
                'reportsByStatus' => $reportsByStatus,
                'monthlyTrends' => $monthlyTrends,
                'counselorWorkload' => $counselorWorkload
            ]
        ]);
    }
}