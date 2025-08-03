<?php

namespace Database\Seeders;

use App\Models\CounselingSession;
use App\Models\QuickConsultation;
use App\Models\StudentJournal;
use App\Models\StudentReport;
use App\Models\User;
use Illuminate\Database\Seeder;

class CounselingSystemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create sample users for each role
        $counselor1 = User::factory()->create([
            'name' => 'Dr. Sarah Wijaya',
            'email' => 'sarah.wijaya@school.edu',
            'role' => 'counselor',
            'phone' => '08123456789',
            'profile_info' => 'Psikolog berpengalaman 10 tahun dalam konseling remaja'
        ]);

        $counselor2 = User::factory()->create([
            'name' => 'Drs. Ahmad Rahman',
            'email' => 'ahmad.rahman@school.edu',
            'role' => 'counselor',
            'phone' => '08123456788',
            'profile_info' => 'Spesialis konseling akademik dan karir'
        ]);

        $homeroomTeacher1 = User::factory()->create([
            'name' => 'Ibu Sari Indira',
            'email' => 'sari.indira@school.edu',
            'role' => 'homeroom_teacher',
            'class_name' => '12A',
            'phone' => '08123456787'
        ]);

        $homeroomTeacher2 = User::factory()->create([
            'name' => 'Pak Budi Santoso',
            'email' => 'budi.santoso@school.edu',
            'role' => 'homeroom_teacher',
            'class_name' => '11B',
            'phone' => '08123456786'
        ]);

        $teacher1 = User::factory()->create([
            'name' => 'Ibu Rina Matematika',
            'email' => 'rina.math@school.edu',
            'role' => 'teacher',
            'phone' => '08123456785'
        ]);

        $teacher2 = User::factory()->create([
            'name' => 'Pak Dedi Bahasa',
            'email' => 'dedi.bahasa@school.edu',
            'role' => 'teacher',
            'phone' => '08123456784'
        ]);

        $principal = User::factory()->create([
            'name' => 'Dr. Hartono Kepala Sekolah',
            'email' => 'hartono@school.edu',
            'role' => 'principal',
            'phone' => '08123456780'
        ]);

        $parent1 = User::factory()->create([
            'name' => 'Ibu Maria Orangtua',
            'email' => 'maria.parent@email.com',
            'role' => 'parent',
            'phone' => '08123456783'
        ]);

        // Create students
        $student1 = User::factory()->create([
            'name' => 'Andi Pratama',
            'email' => 'andi.pratama@student.edu',
            'role' => 'student',
            'student_id' => '2024001',
            'class_name' => '12A',
            'phone' => '08123456782'
        ]);

        $student2 = User::factory()->create([
            'name' => 'Siti Nurhaliza',
            'email' => 'siti.nurhaliza@student.edu',
            'role' => 'student',
            'student_id' => '2024002',
            'class_name' => '12A',
            'phone' => '08123456781'
        ]);

        $student3 = User::factory()->create([
            'name' => 'Budi Setiawan',
            'email' => 'budi.setiawan@student.edu',
            'role' => 'student',
            'student_id' => '2024003',
            'class_name' => '11B',
            'phone' => '08123456779'
        ]);

        $student4 = User::factory()->create([
            'name' => 'Dewi Lestari',
            'email' => 'dewi.lestari@student.edu',
            'role' => 'student',
            'student_id' => '2024004',
            'class_name' => '11B',
            'phone' => '08123456778'
        ]);

        // Create student reports
        StudentReport::create([
            'student_id' => $student1->id,
            'reporter_id' => $teacher1->id,
            'homeroom_teacher_id' => $homeroomTeacher1->id,
            'counselor_id' => $counselor1->id,
            'category' => 'academic',
            'priority' => 'high',
            'status' => 'escalated_to_bk',
            'description' => 'Andi menunjukkan penurunan nilai yang signifikan dalam matematika. Sering tidak mengerjakan PR dan tampak tidak fokus di kelas.',
            'action_taken' => 'Sudah dipanggil untuk berbicara secara pribadi, tetapi belum menunjukkan perbaikan.',
            'counselor_notes' => 'Perlu pendekatan lebih mendalam untuk memahami akar masalah. Kemungkinan ada masalah di rumah.',
        ]);

        StudentReport::create([
            'student_id' => $student2->id,
            'reporter_id' => $teacher2->id,
            'homeroom_teacher_id' => $homeroomTeacher1->id,
            'category' => 'social',
            'priority' => 'medium',
            'status' => 'personal_followup',
            'description' => 'Siti tampak menarik diri dari teman-temannya. Sering menyendiri saat istirahat.',
            'action_taken' => 'Sudah berbicara dengan beberapa teman dekatnya untuk memberikan dukungan.',
        ]);

        StudentReport::create([
            'student_id' => $student3->id,
            'reporter_id' => $teacher1->id,
            'homeroom_teacher_id' => $homeroomTeacher2->id,
            'category' => 'behavioral',
            'priority' => 'urgent',
            'status' => 'monitoring',
            'description' => 'Budi menunjukkan perilaku agresif terhadap teman sekelas. Terlibat dalam beberapa perselisihan.',
        ]);

        // Create counseling sessions
        CounselingSession::create([
            'student_id' => $student1->id,
            'counselor_id' => $counselor1->id,
            'type' => 'face_to_face',
            'status' => 'requested',
            'requested_at' => now()->subDays(2),
            'student_notes' => 'Saya merasa stress dengan pelajaran matematika dan ingin berbicara.',
        ]);

        CounselingSession::create([
            'student_id' => $student2->id,
            'counselor_id' => $counselor1->id,
            'type' => 'online',
            'status' => 'scheduled',
            'requested_at' => now()->subDays(5),
            'scheduled_at' => now()->addDays(1),
            'student_notes' => 'Ingin konsultasi tentang masalah dengan teman-teman.',
        ]);

        CounselingSession::create([
            'student_id' => $student3->id,
            'counselor_id' => $counselor2->id,
            'type' => 'face_to_face',
            'status' => 'completed',
            'requested_at' => now()->subDays(10),
            'scheduled_at' => now()->subDays(3),
            'student_notes' => 'Ingin berbicara tentang masalah kontrol emosi.',
            'counselor_notes' => 'Siswa menunjukkan kemajuan dalam mengenali pemicu emosinya.',
            'session_summary' => 'Sesi fokus pada teknik manajemen marah dan komunikasi assertif.',
        ]);

        // Create student journals
        StudentJournal::create([
            'student_id' => $student1->id,
            'entry_date' => now()->subDays(1),
            'content' => 'Hari ini saya merasa lebih baik setelah berbicara dengan orang tua tentang masalah di sekolah. Mereka sangat mendukung dan membantu saya membuat jadwal belajar yang lebih teratur.',
            'mood' => 'happy',
            'stress_level' => 4,
            'shared_with_counselor' => true,
            'shared_at' => now()->subHours(2),
        ]);

        StudentJournal::create([
            'student_id' => $student2->id,
            'entry_date' => now()->subDays(3),
            'content' => 'Merasa kesepian di sekolah. Teman-teman seperti menjauh dari saya. Tidak tahu apa yang salah dengan diri saya.',
            'mood' => 'sad',
            'stress_level' => 7,
            'shared_with_counselor' => true,
            'shared_at' => now()->subDays(2),
        ]);

        StudentJournal::create([
            'student_id' => $student4->id,
            'entry_date' => now(),
            'content' => 'Hari yang produktif! Berhasil menyelesaikan tugas kelompok dengan baik dan mendapat pujian dari guru. Merasa confident dengan kemampuan saya.',
            'mood' => 'very_happy',
            'stress_level' => 2,
            'shared_with_counselor' => false,
        ]);

        // Create quick consultations
        QuickConsultation::create([
            'student_id' => null, // Anonymous
            'counselor_id' => $counselor1->id,
            'message' => 'Halo Bu, saya ingin bertanya tentang cara mengatasi rasa cemas saat ujian. Apakah ada teknik khusus yang bisa saya gunakan?',
            'response' => null,
            'is_anonymous' => true,
            'status' => 'pending',
            'anonymous_identifier' => 'anon_12345678',
        ]);

        QuickConsultation::create([
            'student_id' => $student4->id,
            'counselor_id' => $counselor2->id,
            'message' => 'Pak, saya bingung memilih jurusan kuliah. Bisa minta saran?',
            'response' => 'Halo Dewi, tentu saja. Kita bisa diskusi lebih lanjut tentang minat dan bakatmu. Bagaimana kalau kita jadwalkan sesi konseling?',
            'is_anonymous' => false,
            'status' => 'responded',
        ]);

        // Create additional sample data using factories
        $students = User::factory(15)->create(['role' => 'student']);
        $teachers = User::factory(8)->create(['role' => 'teacher']);
        
        // Create reports from teachers about students
        foreach ($teachers as $teacher) {
            StudentReport::factory(random_int(2, 5))->create([
                'reporter_id' => $teacher->id,
                'homeroom_teacher_id' => [$homeroomTeacher1->id, $homeroomTeacher2->id][random_int(0, 1)],
                'counselor_id' => random_int(0, 1) ? [$counselor1->id, $counselor2->id][random_int(0, 1)] : null,
            ]);
        }

        // Create journals for students
        foreach ($students->take(10) as $student) {
            StudentJournal::factory(random_int(3, 8))->create([
                'student_id' => $student->id,
            ]);
        }

        // Create counseling sessions
        foreach ($students->take(8) as $student) {
            CounselingSession::factory(random_int(1, 3))->create([
                'student_id' => $student->id,
                'counselor_id' => [$counselor1->id, $counselor2->id][random_int(0, 1)],
            ]);
        }

        // Create quick consultations
        foreach ($students->take(6) as $student) {
            QuickConsultation::factory()->create([
                'student_id' => random_int(0, 1) ? $student->id : null,
                'counselor_id' => [$counselor1->id, $counselor2->id][random_int(0, 1)],
            ]);
        }
    }
}