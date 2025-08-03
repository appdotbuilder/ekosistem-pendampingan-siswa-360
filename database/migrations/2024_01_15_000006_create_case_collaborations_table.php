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
        Schema::create('case_collaborations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('case_id')->constrained('student_reports')->onDelete('cascade');
            $table->foreignId('counselor_id')->constrained('users')->onDelete('cascade');
            $table->string('title');
            $table->text('description')->nullable();
            $table->json('participants');
            $table->enum('status', ['active', 'closed'])->default('active');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('case_id');
            $table->index('counselor_id');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('case_collaborations');
    }
};