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
        Schema::create('quick_consultations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->foreignId('counselor_id')->constrained('users')->onDelete('cascade');
            $table->text('message');
            $table->text('response')->nullable();
            $table->boolean('is_anonymous')->default(false);
            $table->enum('status', ['pending', 'responded', 'closed'])->default('pending');
            $table->string('anonymous_identifier')->nullable();
            $table->timestamps();
            
            // Indexes for performance
            $table->index('student_id');
            $table->index('counselor_id');
            $table->index('status');
            $table->index('is_anonymous');
            $table->index('anonymous_identifier');
            $table->index(['counselor_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quick_consultations');
    }
};