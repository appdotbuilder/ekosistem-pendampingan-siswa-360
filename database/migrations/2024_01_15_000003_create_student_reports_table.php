<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('student_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('reporter_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('homeroom_teacher_id')->nullable()->constrained('users')->onDelete('set null');
            $table->foreignId('counselor_id')->nullable()->constrained('users')->onDelete('set null');
            $table->enum('category', ['academic', 'social', 'behavioral']);
            $table->enum('priority', ['low', 'medium', 'high', 'urgent'])->default('medium');
            $table->enum('status', ['monitoring', 'personal_followup', 'escalated_to_bk', 'resolved'])->default('monitoring');
            $table->text('description');
            $table->text('action_taken')->nullable();
            $table->text('counselor_notes')->nullable();
            $table->boolean('is_anonymous')->default(false);
            $table->timestamps();
            
            // Indexes for performance
            $table->index('student_id');
            $table->index('reporter_id');
            $table->index('homeroom_teacher_id');
            $table->index('counselor_id');
            $table->index('category');
            $table->index('priority');
            $table->index('status');
            $table->index(['student_id', 'status']);
            $table->index(['homeroom_teacher_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_reports');
    }
};