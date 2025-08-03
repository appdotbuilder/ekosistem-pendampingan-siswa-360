<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\QuickConsultation
 *
 * @property int $id
 * @property int|null $student_id
 * @property int $counselor_id
 * @property string $message
 * @property string|null $response
 * @property bool $is_anonymous
 * @property string $status
 * @property string|null $anonymous_identifier
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation query()
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereAnonymousIdentifier($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereCounselorId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereIsAnonymous($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereMessage($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereResponse($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|QuickConsultation whereUpdatedAt($value)
 * @method static \Database\Factories\QuickConsultationFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class QuickConsultation extends Model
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
        'message',
        'response',
        'is_anonymous',
        'status',
        'anonymous_identifier',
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
     * Get the student (if not anonymous).
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /**
     * Get the counselor handling the consultation.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function counselor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'counselor_id');
    }

    /**
     * Scope a query to only include anonymous consultations.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeAnonymous($query)
    {
        return $query->where('is_anonymous', true);
    }

    /**
     * Scope a query to only include consultations with specific status.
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