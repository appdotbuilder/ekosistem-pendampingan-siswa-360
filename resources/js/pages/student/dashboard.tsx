import React from 'react';
import { Head } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
        student_id?: string;
        class_name?: string;
    };
    recentSessions: Array<{
        id: number;
        status: string;
        type: string;
        counselor?: { name: string };
    }>;
    recentJournals: Array<{
        id: number;
        entry_date: string;
        content: string;
        mood: string;
        shared_with_counselor: boolean;
    }>;
    pendingConsultations: number;
    availableCounselors: Array<{
        id: number;
        name: string;
        email: string;
    }>;
    [key: string]: unknown;
}

export default function StudentDashboard({ user, recentSessions, recentJournals, pendingConsultations, availableCounselors }: Props) {
    return (
        <AppShell>
            <Head title="Ruang Aman - Dashboard Siswa" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-3xl">🛡️</span>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Ruang Aman
                        </h1>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                        Selamat datang, {user.name}! Ini adalah ruang aman Anda untuk konseling dan refleksi.
                    </p>
                    {user.class_name && (
                        <div className="mt-2 inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            📚 Kelas {user.class_name}
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 group-hover:scale-110 transition-transform">
                                <span className="text-2xl">💬</span>
                            </div>
                            {pendingConsultations > 0 && (
                                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1">
                                    {pendingConsultations}
                                </span>
                            )}
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Konsul Cepat & Anonim
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Chat langsung dengan Guru BK
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3 mb-4 w-fit group-hover:scale-110 transition-transform">
                            <span className="text-2xl">📅</span>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Jadwalkan Sesi
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Buat jadwal konseling pribadi
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="bg-purple-100 dark:bg-purple-900 rounded-lg p-3 mb-4 w-fit group-hover:scale-110 transition-transform">
                            <span className="text-2xl">📔</span>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Jurnal Digital
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Tulis perasaan & pelacak emosi
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="bg-orange-100 dark:bg-orange-900 rounded-lg p-3 mb-4 w-fit group-hover:scale-110 transition-transform">
                            <span className="text-2xl">📚</span>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Pusat Informasi
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Artikel bantuan & panduan
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Sessions */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="mr-2">🗓️</span>
                            Sesi Konseling Terbaru
                        </h2>
                        {recentSessions.length > 0 ? (
                            <div className="space-y-3">
                                {recentSessions.map((session, index) => (
                                    <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium text-gray-900 dark:text-white">
                                                {session.counselor?.name}
                                            </span>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                session.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                                session.status === 'scheduled' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                                                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                            }`}>
                                                {session.status === 'completed' ? '✅ Selesai' :
                                                 session.status === 'scheduled' ? '📅 Terjadwal' : '⏳ Menunggu'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                                            {session.type === 'online' ? '💻 Online' : '🏫 Tatap Muka'}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <span className="text-4xl mb-4 block">📋</span>
                                <p>Belum ada sesi konseling</p>
                                <p className="text-sm mt-1">Mulai jadwalkan sesi pertama Anda!</p>
                            </div>
                        )}
                    </div>

                    {/* Recent Journals */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="mr-2">📝</span>
                            Jurnal Terbaru
                        </h2>
                        {recentJournals.length > 0 ? (
                            <div className="space-y-3">
                                {recentJournals.map((journal, index) => (
                                    <div key={index} className="border rounded-lg p-3 border-gray-200 dark:border-gray-600">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                {new Date(journal.entry_date).toLocaleDateString('id-ID')}
                                            </span>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg">
                                                    {journal.mood === 'very_happy' ? '😄' :
                                                     journal.mood === 'happy' ? '😊' :
                                                     journal.mood === 'neutral' ? '😐' :
                                                     journal.mood === 'sad' ? '😢' : '😭'}
                                                </span>
                                                {journal.shared_with_counselor && (
                                                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded dark:bg-blue-900 dark:text-blue-200">
                                                        Dibagikan
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                                            {journal.content}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <span className="text-4xl mb-4 block">📔</span>
                                <p>Belum ada jurnal</p>
                                <p className="text-sm mt-1">Mulai tulis perasaan Anda hari ini!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Available Counselors */}
                <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <span className="mr-2">👥</span>
                        Guru BK Tersedia
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {availableCounselors.map((counselor, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-10 h-10 flex items-center justify-center">
                                    <span className="text-lg">👨‍🏫</span>
                                </div>
                                <div>
                                    <div className="font-medium text-gray-900 dark:text-white">
                                        {counselor.name}
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-300">
                                        Online • Tersedia
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppShell>
    );
}