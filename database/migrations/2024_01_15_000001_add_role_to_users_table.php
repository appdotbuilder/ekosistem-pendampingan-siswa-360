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
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['student', 'teacher', 'homeroom_teacher', 'counselor', 'parent', 'principal'])
                  ->default('student')
                  ->after('email');
            $table->string('student_id')->nullable()->after('role');
            $table->string('class_name')->nullable()->after('student_id');
            $table->string('phone')->nullable()->after('class_name');
            $table->text('profile_info')->nullable()->after('phone');
            $table->boolean('is_active')->default(true)->after('profile_info');
            
            // Indexes for performance
            $table->index('role');
            $table->index(['role', 'is_active']);
            $table->index('student_id');
            $table->index('class_name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'role',
                'student_id', 
                'class_name',
                'phone',
                'profile_info',
                'is_active'
            ]);
        });
    }
};