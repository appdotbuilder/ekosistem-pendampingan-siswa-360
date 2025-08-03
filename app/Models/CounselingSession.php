<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\CounselingSession
 *
 * @property int $id
 * @property int $student_id
 * @property int $counselor_id
 * @property string $type
 * @property string $status
 * @property \Illuminate\Support\Carbon $requested_at
 * @property \Illuminate\Support\Carbon|null $scheduled_at
 * @property string|null $student_notes
 * @property string|null $counselor_notes
 * @property string|null $session_summary
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession query()
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereCounselorId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereCounselorNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereRequestedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereScheduledAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereSessionSummary($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereStudentNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CounselingSession whereUpdatedAt($value)
 * @method static \Database\Factories\CounselingSessionFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class CounselingSession extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'student_id',
        'counselor_id',
        'type',
        'status',
        'requested_at',
        'scheduled_at',
        'student_notes',
        'counselor_notes',
        'session_summary',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'requested_at' => 'datetime',
        'scheduled_at' => 'datetime',
    ];

    /**
     * Get the student who requested the session.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /**
     * Get the counselor assigned to the session.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function counselor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'counselor_id');
    }

    /**
     * Scope a query to only include sessions with specific status.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $status
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeWithStatus($query, string $status)
    {
        return $query->where('status', $status);
    }
}