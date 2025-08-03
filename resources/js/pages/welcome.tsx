import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const userRoles = [
        {
            icon: '🛡️',
            title: 'Murid - Ruang Aman',
            description: 'Konsultasi anonim, jadwal sesi konseling, jurnal digital & pelacak emosi',
            features: ['Chat Anonim dengan Guru BK', 'Jadwalkan Sesi Konseling', 'Jurnal Digital & Mood Tracker', 'Pusat Informasi Bantuan']
        },
        {
            icon: '📡',
            title: 'Guru Mata Pelajaran - Radar Kelas',
            description: 'Laporkan kekhawatiran siswa dengan sistem "Beri Sinyal" yang mudah',
            features: ['Tombol "Beri Sinyal" Cepat', 'Laporan Akademik, Sosial, Perilaku', 'Riwayat Laporan Pribadi', 'Integrasi dengan Wali Kelas']
        },
        {
            icon: '🎯',
            title: 'Wali Kelas - Dasbor Pendampingan',
            description: 'Kelola semua laporan siswa di kelas dengan sistem agregasi sinyal',
            features: ['Agregator Sinyal Kelas', 'Manajemen Kasus Terpusat', 'Eskalasi ke BK', 'Tracking Status Kasus']
        },
        {
            icon: '🧠',
            title: 'Guru BK - Pusat Kendali Konseling',
            description: 'Manajemen kasus digital dengan enkripsi dan kolaborasi internal',
            features: ['Dashboard Kasus Terpusat', 'Log Konseling Terenkripsi', 'Ruang Diskusi Kasus Rahasia', 'Analisis & Evaluasi']
        },
        {
            icon: '🤝',
            title: 'Orang Tua - Jendela Kemitraan',
            description: 'Akses portal berbasis undangan dengan ringkasan & rencana aksi',
            features: ['Akses Berbasis Undangan', 'Ringkasan Isu Terkurasi', 'Rencana Aksi Tersepakati', 'Komunikasi Sekolah-Rumah']
        },
        {
            icon: '📊',
            title: 'Kepala Sekolah - Dasbor Strategis',
            description: 'Analitik data agregat dan anonim untuk pengambilan keputusan strategis',
            features: ['Statistik Sekolah Anonim', 'Tren & Metrik Kinerja BK', 'Generator Laporan Eksekutif', 'Dashboard Analitik']
        }
    ];

    return (
        <>
            <Head title="Ekosistem Pendampingan Siswa 360°">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
                {/* Header */}
                <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/80">
                    <div className="mx-auto max-w-7xl px-6 py-4">
                        <nav className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="text-2xl">🌟</div>
                                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                    Ekosistem Pendampingan Siswa 360°
                                </h1>
                            </div>
                            <div className="flex items-center gap-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                        >
                                            Daftar
                                        </Link>
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="relative py-20">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="text-center">
                            <div className="mb-6 inline-flex items-center rounded-full bg-blue-100 px-6 py-2 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                <span className="mr-2">🚀</span>
                                Platform Bimbingan Konseling Komprehensif
                            </div>
                            <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                    Ekosistem Pendampingan
                                </span>
                                <br />
                                Siswa 360°
                            </h1>
                            <p className="mx-auto mb-10 max-w-3xl text-xl leading-8 text-gray-600 dark:text-gray-300">
                                Sistem bimbingan konseling terpadu yang menghubungkan siswa, guru, wali kelas, 
                                konselor, orang tua, dan kepala sekolah dalam satu platform yang aman dan efektif.
                            </p>
                            
                            {!auth.user && (
                                <div className="flex justify-center gap-4">
                                    <Link
                                        href={route('register')}
                                        className="inline-flex items-center rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105 transition-all duration-200"
                                    >
                                        <span className="mr-2">✨</span>
                                        Mulai Sekarang
                                    </Link>
                                    <Link
                                        href={route('login')}
                                        className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-8 py-3 text-lg font-semibold text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                                    >
                                        <span className="mr-2">🔐</span>
                                        Masuk
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* User Roles Section */}
                <section className="py-20 bg-gray-50 dark:bg-gray-800">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                Peran & Fitur Utama
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                                Setiap peran memiliki dashboard dan fitur khusus yang disesuaikan dengan kebutuhan 
                                mereka dalam ekosistem pendampingan siswa.
                            </p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {userRoles.map((role, index) => (
                                <div key={index} className="group">
                                    <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group-hover:border-blue-300 dark:group-hover:border-blue-600">
                                        <div className="text-4xl mb-4">{role.icon}</div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                            {role.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                                            {role.description}
                                        </p>
                                        <ul className="space-y-2">
                                            {role.features.map((feature, featureIndex) => (
                                                <li key={featureIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                                                    <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Key Features Section */}
                <section className="py-20">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                Fitur Unggulan Sistem
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-300">
                                Teknologi terdepan untuk mendukung kesejahteraan mental siswa
                            </p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="text-center group">
                                <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                                    <span className="text-2xl">🔒</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Konsultasi Anonim
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm">
                                    Chat langsung dengan konselor tanpa mengungkap identitas
                                </p>
                            </div>
                            
                            <div className="text-center group">
                                <div className="bg-green-100 dark:bg-green-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                                    <span className="text-2xl">📊</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Analytics Dashboard
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm">
                                    Analisis data untuk pengambilan keputusan strategis
                                </p>
                            </div>
                            
                            <div className="text-center group">
                                <div className="bg-purple-100 dark:bg-purple-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                                    <span className="text-2xl">🔐</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Data Terenkripsi
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm">
                                    Keamanan data tingkat enterprise untuk melindungi privasi
                                </p>
                            </div>
                            
                            <div className="text-center group">
                                <div className="bg-orange-100 dark:bg-orange-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                                    <span className="text-2xl">⚡</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Real-time Alerts
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm">
                                    Notifikasi instan untuk situasi yang memerlukan perhatian
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
                    <div className="mx-auto max-w-4xl px-6 text-center">
                        <h2 className="text-4xl font-bold text-white mb-6">
                            Siap Membangun Ekosistem Pendampingan yang Lebih Baik?
                        </h2>
                        <p className="text-xl text-blue-100 mb-8">
                            Bergabunglah dengan sekolah-sekolah yang telah mempercayai platform kami 
                            untuk menciptakan lingkungan belajar yang lebih sehat dan supportif.
                        </p>
                        
                        {!auth.user && (
                            <Link
                                href={route('register')}
                                className="inline-flex items-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-blue-600 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 transform hover:scale-105 transition-all duration-200"
                            >
                                <span className="mr-2">🚀</span>
                                Mulai Perjalanan Anda
                            </Link>
                        )}
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 py-12">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="text-center">
                            <div className="flex items-center justify-center space-x-3 mb-4">
                                <span className="text-2xl">🌟</span>
                                <span className="text-xl font-bold text-white">
                                    Ekosistem Pendampingan Siswa 360°
                                </span>
                            </div>
                            <p className="text-gray-400 mb-8">
                                Membangun masa depan pendidikan yang lebih peduli dan responsif terhadap kebutuhan siswa.
                            </p>
                            <div className="flex justify-center space-x-6 text-sm text-gray-400">
                                <span>📧 Dukungan konseling 24/7</span>
                                <span>🔒 Data terproteksi penuh</span>
                                <span>📊 Analytics mendalam</span>
                            </div>
                            <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-gray-500">
                                © 2024 Ekosistem Pendampingan Siswa 360°. Dikembangkan dengan ❤️ untuk kesejahteraan siswa Indonesia.
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}