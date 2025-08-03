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
        Schema::create('student_journals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
            $table->date('entry_date');
            $table->text('content');
            $table->enum('mood', ['very_sad', 'sad', 'neutral', 'happy', 'very_happy']);
            $table->integer('stress_level')->default(5);
            $table->boolean('shared_with_counselor')->default(false);
            $table->timestamp('shared_at')->nullable();
            $table->timestamps();
            
            // Indexes for performance
            $table->index('student_id');
            $table->index('entry_date');
            $table->index('mood');
            $table->index('shared_with_counselor');
            $table->index(['student_id', 'entry_date']);
            $table->index(['student_id', 'shared_with_counselor']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_journals');
    }
};