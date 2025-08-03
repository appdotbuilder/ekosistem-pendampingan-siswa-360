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
        Schema::create('counseling_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('counselor_id')->constrained('users')->onDelete('cascade');
            $table->enum('type', ['online', 'face_to_face'])->default('face_to_face');
            $table->enum('status', ['requested', 'scheduled', 'completed', 'cancelled'])->default('requested');
            $table->datetime('requested_at');
            $table->datetime('scheduled_at')->nullable();
            $table->text('student_notes')->nullable();
            $table->text('counselor_notes')->nullable();
            $table->text('session_summary')->nullable();
            $table->timestamps();
            
            // Indexes for performance
            $table->index('student_id');
            $table->index('counselor_id');
            $table->index('status');
            $table->index('scheduled_at');
            $table->index(['student_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('counseling_sessions');
    }
};