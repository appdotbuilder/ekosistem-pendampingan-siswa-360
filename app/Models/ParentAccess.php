<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\ParentAccess
 *
 * @property int $id
 * @property int $parent_id
 * @property int $student_id
 * @property int $invited_by
 * @property string $invitation_token
 * @property \Illuminate\Support\Carbon $invited_at
 * @property \Illuminate\Support\Carbon|null $accepted_at
 * @property string $status
 * @property array|null $accessible_cases
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess query()
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereAcceptedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereAccessibleCases($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereInvitationToken($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereInvitedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereInvitedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereParentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|ParentAccess whereUpdatedAt($value)

 * 
 * @mixin \Eloquent
 */
class ParentAccess extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'parent_id',
        'student_id',
        'invited_by',
        'invitation_token',
        'invited_at',
        'accepted_at',
        'status',
        'accessible_cases',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'invited_at' => 'datetime',
        'accepted_at' => 'datetime',
        'accessible_cases' => 'array',
    ];

    /**
     * Get the parent user.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(User::class, 'parent_id');
    }

    /**
     * Get the student.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /**
     * Get the school staff who sent the invitation.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function invitedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'invited_by');
    }

    /**
     * Scope a query to only include accepted invitations.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeAccepted($query)
    {
        return $query->where('status', 'accepted');
    }

    /**
     * Scope a query to only include pending invitations.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }
}