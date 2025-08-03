<?php

namespace Database\Factories;

use App\Models\CounselingSession;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\CounselingSession>
 */
class CounselingSessionFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\CounselingSession>
     */
    protected $model = CounselingSession::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $statuses = ['requested', 'scheduled', 'completed', 'cancelled'];
        $types = ['online', 'face_to_face'];
        $status = $this->faker->randomElement($statuses);
        
        return [
            'student_id' => User::factory(),
            'counselor_id' => User::factory(),
            'type' => $this->faker->randomElement($types),
            'status' => $status,
            'requested_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
            'scheduled_at' => $status !== 'requested' ? $this->faker->dateTimeBetween('now', '+1 week') : null,
            'student_notes' => $this->faker->optional()->sentence(),
            'counselor_notes' => $status === 'completed' ? $this->faker->paragraph() : null,
            'session_summary' => $status === 'completed' ? $this->faker->paragraph() : null,
        ];
    }
}