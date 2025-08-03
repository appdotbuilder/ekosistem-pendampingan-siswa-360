<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\StudentJournal
 *
 * @property int $id
 * @property int $student_id
 * @property \Illuminate\Support\Carbon $entry_date
 * @property string $content
 * @property string $mood
 * @property int $stress_level
 * @property bool $shared_with_counselor
 * @property \Illuminate\Support\Carbon|null $shared_at
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal query()
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereContent($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereEntryDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereMood($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereSharedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereSharedWithCounselor($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereStressLevel($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StudentJournal whereUpdatedAt($value)
 * @method static \Database\Factories\StudentJournalFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class StudentJournal extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'student_id',
        'entry_date',
        'content',
        'mood',
        'stress_level',
        'shared_with_counselor',
        'shared_at',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'entry_date' => 'date',
        'shared_with_counselor' => 'boolean',
        'shared_at' => 'datetime',
        'stress_level' => 'integer',
    ];

    /**
     * Get the student who owns the journal.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /**
     * Scope a query to only include shared journals.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeShared($query)
    {
        return $query->where('shared_with_counselor', true);
    }

    /**
     * Scope a query to only include journals with specific mood.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $mood
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeWithMood($query, string $mood)
    {
        return $query->where('mood', $mood);
    }
}