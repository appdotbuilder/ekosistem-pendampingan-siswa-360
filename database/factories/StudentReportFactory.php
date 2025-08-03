<?php

namespace Database\Factories;

use App\Models\StudentReport;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\StudentReport>
 */
class StudentReportFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\StudentReport>
     */
    protected $model = StudentReport::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = ['academic', 'social', 'behavioral'];
        $priorities = ['low', 'medium', 'high', 'urgent'];
        $statuses = ['monitoring', 'personal_followup', 'escalated_to_bk', 'resolved'];
        
        return [
            'student_id' => User::factory(),
            'reporter_id' => User::factory(),
            'homeroom_teacher_id' => User::factory(),
            'counselor_id' => $this->faker->optional()->randomElement([User::factory()]),
            'category' => $this->faker->randomElement($categories),
            'priority' => $this->faker->randomElement($priorities),
            'status' => $this->faker->randomElement($statuses),
            'description' => $this->faker->paragraph(),
            'action_taken' => $this->faker->optional()->paragraph(),
            'counselor_notes' => $this->faker->optional()->paragraph(),
            'is_anonymous' => $this->faker->boolean(20), // 20% chance of being anonymous
        ];
    }
}