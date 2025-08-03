<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\StudentReport
 *
 * @property int $id
 * @property int $student_id
 * @property int $reporter_id
 * @property int|null $homeroom_teacher_id
 * @property int|null $counselor_id
 * @property string $category
 * @property string $priority
 * @property string $status
 * @property string $description
 * @property string|null $action_taken
 * @property string|null $counselor_notes
 * @property bool $is_anonymous
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport query()
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereActionTaken($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereCategory($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereCounselorId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereCounselorNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereHomeroomTeacherId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereIsAnonymous($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport wherePriority($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereReporterId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentReport whereUpdatedAt($value)
 * @method static \Database\Factories\StudentReportFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class StudentReport extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'student_id',
        'reporter_id',
        'homeroom_teacher_id',
        'counselor_id',
        'category',
        'priority',
        'status',
        'description',
        'action_taken',
        'counselor_notes',
        'is_anonymous',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_anonymous' => 'boolean',
    ];

    /**
     * Get the student being reported.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /**
     * Get the teacher who made the report.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function reporter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reporter_id');
    }

    /**
     * Get the homeroom teacher.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function homeroomTeacher(): BelongsTo
    {
        return $this->belongsTo(User::class, 'homeroom_teacher_id');
    }

    /**
     * Get the assigned counselor.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function counselor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'counselor_id');
    }

    /**
     * Get case collaborations for this report.
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function collaborations(): HasMany
    {
        return $this->hasMany(CaseCollaboration::class, 'case_id');
    }

    /**
     * Scope a query to only include reports with specific status.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $status
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeWithStatus($query, string $status)
    {
        return $query->where('status', $status);
    }

    /**
     * Scope a query to only include reports with specific priority.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $priority
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeWithPriority($query, string $priority)
    {
        return $query->where('priority', $priority);
    }
}