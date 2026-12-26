<?php

namespace App\Http\Controllers;

use App\Models\Task;

class DashboardController extends Controller
{
    public function index()
    {
        $totalTasks = Task::count();

        $completedTasks = Task::where('status', 'selesai')->count();

        $pendingTasks = Task::where('status', 'belum selesai')->count();

        $tasks = Task::latest()->get();

        return view('dashboard', compact(
            'totalTasks',
            'completedTasks',
            'pendingTasks',
            'tasks'
        ));
    }
}