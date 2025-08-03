<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\CaseCollaboration
 *
 * @property int $id
 * @property int $case_id
 * @property int $counselor_id
 * @property string $title
 * @property string|null $description
 * @property array $participants
 * @property string $status
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration query()
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereCaseId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereCounselorId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereParticipants($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereTitle($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CaseCollaboration whereUpdatedAt($value)

 * 
 * @mixin \Eloquent
 */
class CaseCollaboration extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'case_id',
        'counselor_id',
        'title',
        'description',
        'participants',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'participants' => 'array',
    ];

    /**
     * Get the related case/report.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function case(): BelongsTo
    {
        return $this->belongsTo(StudentReport::class, 'case_id');
    }

    /**
     * Get the counselor who created the collaboration.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function counselor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'counselor_id');
    }

    /**
     * Scope a query to only include active collaborations.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
}