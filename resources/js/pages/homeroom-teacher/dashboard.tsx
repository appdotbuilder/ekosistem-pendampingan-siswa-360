import React from 'react';
import { Head } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
        class_name?: string;
    };
    classReports: Array<{
        id: number;
        student?: { name: string };
        reporter?: { name: string };
        counselor?: { name: string };
        category: string;
        priority: string;
        status: string;
        description: string;
        action_taken?: string;
        counselor_notes?: string;
        created_at: string;
    }>;
    reportsByStatus: {
        monitoring: number;
        personal_followup: number;
        escalated_to_bk: number;
        resolved: number;
    };
    reportsByCategory: {
        academic: number;
        social: number;
        behavioral: number;
    };
    [key: string]: unknown;
}

export default function HomeroomTeacherDashboard({ user, classReports, reportsByStatus, reportsByCategory }: Props) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            case 'escalated_to_bk': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
            case 'personal_followup': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
            default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent': return 'bg-red-500';
            case 'high': return 'bg-orange-500';
            case 'medium': return 'bg-yellow-500';
            default: return 'bg-green-500';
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

    return (
        <AppShell>
            <Head title="Dasbor Pendampingan Kelas - Wali Kelas" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-3xl">🎯</span>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Dasbor Pendampingan Kelas
                        </h1>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                        Selamat datang, {user.name}! Kelola semua laporan siswa di kelas {user.class_name}.
                    </p>
                    {user.class_name && (
                        <div className="mt-3 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            🏫 Wali Kelas {user.class_name}
                        </div>
                    )}
                </div>

                {/* Status Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Dalam Pemantauan</p>
                                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{reportsByStatus.monitoring}</p>
                            </div>
                            <div className="bg-yellow-100 dark:bg-yellow-900 rounded-lg p-3">
                                <span className="text-2xl">👀</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Tindak Lanjut</p>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{reportsByStatus.personal_followup}</p>
                            </div>
                            <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3">
                                <span className="text-2xl">📞</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Eskalasi BK</p>
                                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{reportsByStatus.escalated_to_bk}</p>
                            </div>
                            <div className="bg-red-100 dark:bg-red-900 rounded-lg p-3">
                                <span className="text-2xl">🚨</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Selesai</p>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{reportsByStatus.resolved}</p>
                            </div>
                            <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3">
                                <span className="text-2xl">✅</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="text-2xl">📚</span>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Masalah Akademik</h3>
                        </div>
                        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">{reportsByCategory.academic}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Kesulitan belajar, nilai menurun</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="text-2xl">👥</span>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Masalah Sosial</h3>
                        </div>
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">{reportsByCategory.social}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Isolasi, konflik dengan teman</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="text-2xl">⚠️</span>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Masalah Perilaku</h3>
                        </div>
                        <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">{reportsByCategory.behavioral}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Agresif, melanggar aturan</p>
                    </div>
                </div>

                {/* Reports List */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                            <span className="mr-2">📊</span>
                            Semua Laporan Kelas {user.class_name}
                        </h2>
                        <div className="flex space-x-2">
                            <select className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm">
                                <option>Semua Status</option>
                                <option>Pemantauan</option>
                                <option>Tindak Lanjut</option>
                                <option>Eskalasi BK</option>
                                <option>Selesai</option>
                            </select>
                            <select className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm">
                                <option>Semua Kategori</option>
                                <option>Akademik</option>
                                <option>Sosial</option>
                                <option>Perilaku</option>
                            </select>
                        </div>
                    </div>

                    {classReports.length > 0 ? (
                        <div className="space-y-4">
                            {classReports.map((report, index) => (
                                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center space-x-4">
                                            <span className="text-2xl">{getCategoryIcon(report.category)}</span>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                                                    {report.student?.name}
                                                </h3>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <span className="text-sm text-gray-600 dark:text-gray-300">
                                                        Dilaporkan oleh: {report.reporter?.name}
                                                    </span>
                                                    <span className="text-gray-400">•</span>
                                                    <span className="text-sm text-gray-600 dark:text-gray-300">
                                                        {new Date(report.created_at).toLocaleDateString('id-ID')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-3 h-3 rounded-full ${getPriorityColor(report.priority)}`}></div>
                                            <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(report.status)}`}>
                                                {report.status === 'monitoring' ? '👀 Pemantauan' :
                                                 report.status === 'personal_followup' ? '📞 Tindak Lanjut' :
                                                 report.status === 'escalated_to_bk' ? '🚨 Eskalasi BK' : '✅ Selesai'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 dark:bg-gray-600 rounded-lg p-4 mb-4">
                                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                            <strong>Deskripsi:</strong>
                                        </p>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                            {report.description}
                                        </p>
                                    </div>

                                    {report.action_taken && (
                                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
                                            <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
                                                <strong>Tindakan yang Diambil:</strong>
                                            </p>
                                            <p className="text-sm text-blue-700 dark:text-blue-300">
                                                {report.action_taken}
                                            </p>
                                        </div>
                                    )}

                                    {report.counselor_notes && (
                                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mb-4">
                                            <p className="text-sm text-green-800 dark:text-green-200 mb-2">
                                                <strong>Catatan Konselor:</strong>
                                            </p>
                                            <p className="text-sm text-green-700 dark:text-green-300">
                                                {report.counselor_notes}
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-600">
                                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                            <span>Prioritas: {
                                                report.priority === 'urgent' ? '🔴 Mendesak' :
                                                report.priority === 'high' ? '🟠 Tinggi' :
                                                report.priority === 'medium' ? '🟡 Sedang' : '🟢 Rendah'
                                            }</span>
                                            {report.counselor && (
                                                <>
                                                    <span>•</span>
                                                    <span>Konselor: {report.counselor.name}</span>
                                                </>
                                            )}
                                        </div>
                                        <div className="flex space-x-2">
                                            {report.status === 'monitoring' && (
                                                <>
                                                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                                                        Tindak Lanjut Pribadi
                                                    </button>
                                                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors">
                                                        Eskalasi ke BK
                                                    </button>
                                                </>
                                            )}
                                            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors">
                                                Detail
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            <span className="text-6xl mb-4 block">🎯</span>
                            <h3 className="text-lg font-medium mb-2">Belum Ada Laporan</h3>
                            <p className="mb-6">
                                Belum ada laporan siswa untuk kelas {user.class_name}. 
                                Semua siswa dalam kondisi baik!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}