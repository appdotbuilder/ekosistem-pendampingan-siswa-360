import React from 'react';
import { Head } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
    };
    myReports: Array<{
        id: number;
        student?: { name: string };
        homeroom_teacher?: { name: string };
        category: string;
        priority: string;
        status: string;
        description: string;
        created_at: string;
    }>;
    reportStats: {
        total: number;
        pending: number;
        escalated: number;
    };
    [key: string]: unknown;
}

export default function TeacherDashboard({ user, myReports, reportStats }: Props) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            case 'escalated_to_bk': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
            case 'personal_followup': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
            default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
        }
    };

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'academic': return '📚';
            case 'social': return '👥';
            case 'behavioral': return '⚠️';
            default: return '📋';
        }
    };

    const getPriorityIcon = (priority: string) => {
        switch (priority) {
            case 'urgent': return '🔴';
            case 'high': return '🟠';
            case 'medium': return '🟡';
            default: return '🟢';
        }
    };

    return (
        <AppShell>
            <Head title="Radar Kelas - Dashboard Guru" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-3xl">📡</span>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Radar Kelas
                        </h1>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                        Selamat datang, {user.name}! Pantau dan laporkan kekhawatiran siswa dengan mudah.
                    </p>
                </div>

                {/* Quick Report Button */}
                <div className="mb-8">
                    <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 flex items-center space-x-3">
                        <span className="text-2xl group-hover:animate-pulse">🚨</span>
                        <span className="text-lg">Beri Sinyal - Laporkan Kekhawatiran Siswa</span>
                    </button>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Laporan</p>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{reportStats.total}</p>
                            </div>
                            <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3">
                                <span className="text-2xl">📊</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Dalam Pemantauan</p>
                                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{reportStats.pending}</p>
                            </div>
                            <div className="bg-yellow-100 dark:bg-yellow-900 rounded-lg p-3">
                                <span className="text-2xl">👀</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Eskalasi ke BK</p>
                                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{reportStats.escalated}</p>
                            </div>
                            <div className="bg-red-100 dark:bg-red-900 rounded-lg p-3">
                                <span className="text-2xl">🚨</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* My Reports */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                            <span className="mr-2">📝</span>
                            Riwayat Sinyal Pribadi
                        </h2>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                            Buat Laporan Baru
                        </button>
                    </div>

                    {myReports.length > 0 ? (
                        <div className="space-y-4">
                            {myReports.map((report, index) => (
                                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center space-x-3">
                                            <span className="text-2xl">{getCategoryIcon(report.category)}</span>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                                    {report.student?.name}
                                                </h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                                    {report.category === 'academic' ? 'Masalah Akademik' :
                                                     report.category === 'social' ? 'Masalah Sosial' : 'Masalah Perilaku'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm">
                                                {getPriorityIcon(report.priority)}
                                            </span>
                                            <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(report.status)}`}>
                                                {report.status === 'monitoring' ? '👀 Pemantauan' :
                                                 report.status === 'personal_followup' ? '📞 Tindak Lanjut' :
                                                 report.status === 'escalated_to_bk' ? '🚨 Eskalasi BK' : '✅ Selesai'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 dark:bg-gray-600 rounded-lg p-4 mb-4">
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                            {report.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center space-x-4">
                                            <span>📅 {new Date(report.created_at).toLocaleDateString('id-ID')}</span>
                                            {report.homeroom_teacher && (
                                                <span>👨‍🏫 Wali Kelas: {report.homeroom_teacher.name}</span>
                                            )}
                                        </div>
                                        <div className="flex space-x-2">
                                            <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                                                Detail
                                            </button>
                                            {report.status === 'monitoring' && (
                                                <button className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300">
                                                    Update
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            <span className="text-6xl mb-4 block">📡</span>
                            <h3 className="text-lg font-medium mb-2">Belum Ada Laporan</h3>
                            <p className="mb-6">
                                Gunakan tombol "Beri Sinyal" untuk melaporkan kekhawatiran tentang siswa.
                            </p>
                            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                                <span className="mr-2">🚨</span>
                                Buat Laporan Pertama
                            </button>
                        </div>
                    )}
                </div>

                {/* Help Section */}
                <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <span className="mr-2">💡</span>
                        Panduan Penggunaan Radar Kelas
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                            <div className="text-2xl mb-2">📚</div>
                            <h4 className="font-medium text-gray-900 dark:text-white mb-1">Akademik</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Kesulitan belajar, nilai menurun, tidak mengerjakan tugas
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                            <div className="text-2xl mb-2">👥</div>
                            <h4 className="font-medium text-gray-900 dark:text-white mb-1">Sosial</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Isolasi, konflik teman, kesulitan berinteraksi
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                            <div className="text-2xl mb-2">⚠️</div>
                            <h4 className="font-medium text-gray-900 dark:text-white mb-1">Perilaku</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Agresif, membolos, melanggar aturan sekolah
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}