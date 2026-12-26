<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = [
        'judul',
        'deskripsi',
        'tanggal_deadline',
        'status',
    ];

    protected $casts = [
        'tanggal_deadline' => 'date',
    ];
}
