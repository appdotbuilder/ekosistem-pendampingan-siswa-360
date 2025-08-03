<?php

namespace Database\Factories;

use App\Models\QuickConsultation;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\QuickConsultation>
 */
class QuickConsultationFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\QuickConsultation>
     */
    protected $model = QuickConsultation::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $statuses = ['pending', 'responded', 'closed'];
        $isAnonymous = $this->faker->boolean(40); // 40% chance of being anonymous
        $status = $this->faker->randomElement($statuses);
        
        return [
            'student_id' => $isAnonymous ? null : User::factory(),
            'counselor_id' => User::factory(),
            'message' => $this->faker->paragraph(),
            'response' => $status !== 'pending' ? $this->faker->paragraph() : null,
            'is_anonymous' => $isAnonymous,
            'status' => $status,
            'anonymous_identifier' => $isAnonymous ? 'anon_' . $this->faker->unique()->randomNumber(8) : null,
        ];
    }
}