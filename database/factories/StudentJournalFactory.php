<?php

namespace Database\Factories;

use App\Models\StudentJournal;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\StudentJournal>
 */
class StudentJournalFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\StudentJournal>
     */
    protected $model = StudentJournal::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $moods = ['very_sad', 'sad', 'neutral', 'happy', 'very_happy'];
        $sharedWithCounselor = $this->faker->boolean(30); // 30% chance of being shared
        
        return [
            'student_id' => User::factory(),
            'entry_date' => $this->faker->dateTimeBetween('-2 months', 'now')->format('Y-m-d'),
            'content' => $this->faker->paragraphs(random_int(2, 4), true),
            'mood' => $this->faker->randomElement($moods),
            'stress_level' => $this->faker->numberBetween(1, 10),
            'shared_with_counselor' => $sharedWithCounselor,
            'shared_at' => $sharedWithCounselor ? $this->faker->dateTimeBetween('-1 month', 'now') : null,
        ];
    }
}