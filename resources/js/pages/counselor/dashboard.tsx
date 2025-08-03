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
    pendingSessions: Array<{
        id: number;
        student?: { name: string };
        requested_at: string;
        student_notes?: string;
        type: string;
    }>;
    escalatedCases: Array<{
        id: number;
        student?: { name: string };
        reporter?: { name: string };
        category: string;
        priority: string;
        description: string;
    }>;
    pendingConsultations: Array<{
        id: number;
        student?: { name: string };
        message: string;
        is_anonymous: boolean;
        anonymous_identifier?: string;
        created_at: string;
    }>;
    sharedJournals: Array<{
        id: number;
        student?: { name: string };
        entry_date: string;
        content: string;
        mood: string;
        stress_level: number;
    }>;
    [key: string]: unknown;
}

export default function CounselorDashboard({ user, pendingSessions, escalatedCases, pendingConsultations, sharedJournals }: Props) {
    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
            case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
            case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
            default: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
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
            <Head title="Pusat Kendali Konseling - Dashboard Guru BK" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-3xl">🧠</span>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Pusat Kendali Konseling
                        </h1>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                        Selamat datang, {user.name}! Kelola semua kasus dan konseling dari satu tempat.
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Sesi Menunggu</p>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{pendingSessions.length}</p>
                            </div>
                            <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3">
                                <span className="text-2xl">📅</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Kasus Tereskalasi</p>
                                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{escalatedCases.length}</p>
                            </div>
                            <div className="bg-red-100 dark:bg-red-900 rounded-lg p-3">
                                <span className="text-2xl">🚨</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Konsul Menunggu</p>
                                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{pendingConsultations.length}</p>
                            </div>
                            <div className="bg-yellow-100 dark:bg-yellow-900 rounded-lg p-3">
                                <span className="text-2xl">💬</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Jurnal Dibagikan</p>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{sharedJournals.length}</p>
                            </div>
                            <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3">
                                <span className="text-2xl">📔</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Pending Sessions */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="mr-2">📅</span>
                            Permintaan Sesi Konseling
                        </h2>
                        {pendingSessions.length > 0 ? (
                            <div className="space-y-4">
                                {pendingSessions.slice(0, 5).map((session, index) => (
                                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium text-gray-900 dark:text-white">
                                                {session.student?.name}
                                            </span>
                                            <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded dark:bg-blue-900 dark:text-blue-200">
                                                {session.type === 'online' ? '💻 Online' : '🏫 Tatap Muka'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                                            Diminta: {new Date(session.requested_at).toLocaleDateString('id-ID')}
                                        </p>
                                        {session.student_notes && (
                                            <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-600 p-2 rounded">
                                                "{session.student_notes}"
                                            </p>
                                        )}
                                        <div className="flex space-x-2 mt-3">
                                            <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors">
                                                Jadwalkan
                                            </button>
                                            <button className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700 transition-colors">
                                                Detail
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <span className="text-4xl mb-4 block">📅</span>
                                <p>Tidak ada permintaan sesi</p>
                            </div>
                        )}
                    </div>

                    {/* Escalated Cases */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="mr-2">🚨</span>
                            Kasus Tereskalasi
                        </h2>
                        {escalatedCases.length > 0 ? (
                            <div className="space-y-4">
                                {escalatedCases.slice(0, 5).map((case_, index) => (
                                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg">{getCategoryIcon(case_.category)}</span>
                                                <span className="font-medium text-gray-900 dark:text-white">
                                                    {case_.student?.name}
                                                </span>
                                            </div>
                                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(case_.priority)}`}>
                                                {case_.priority === 'urgent' ? '🔴 Mendesak' :
                                                 case_.priority === 'high' ? '🟠 Tinggi' :
                                                 case_.priority === 'medium' ? '🟡 Sedang' : '🟢 Rendah'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                                            Dilaporkan oleh: {case_.reporter?.name}
                                        </p>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-600 p-2 rounded mb-3">
                                            {case_.description}
                                        </p>
                                        <div className="flex space-x-2">
                                            <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors">
                                                Tangani
                                            </button>
                                            <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors">
                                                Kolaborasi
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <span className="text-4xl mb-4 block">✅</span>
                                <p>Tidak ada kasus tereskalasi</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Pending Consultations */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="mr-2">💬</span>
                            Konsultasi Menunggu Respons
                        </h2>
                        {pendingConsultations.length > 0 ? (
                            <div className="space-y-4">
                                {pendingConsultations.slice(0, 5).map((consultation, index) => (
                                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium text-gray-900 dark:text-white">
                                                {consultation.is_anonymous ? 
                                                    `🔒 Anonim #${consultation.anonymous_identifier?.slice(-4)}` : 
                                                    consultation.student?.name
                                                }
                                            </span>
                                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                                {new Date(consultation.created_at).toLocaleString('id-ID')}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-600 p-3 rounded mb-3">
                                            {consultation.message}
                                        </p>
                                        <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                                            Balas Konsultasi
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <span className="text-4xl mb-4 block">💬</span>
                                <p>Tidak ada konsultasi menunggu</p>
                            </div>
                        )}
                    </div>

                    {/* Shared Journals */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="mr-2">📔</span>
                            Jurnal yang Dibagikan
                        </h2>
                        {sharedJournals.length > 0 ? (
                            <div className="space-y-4">
                                {sharedJournals.slice(0, 5).map((journal, index) => (
                                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium text-gray-900 dark:text-white">
                                                {journal.student?.name}
                                            </span>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg">
                                                    {journal.mood === 'very_happy' ? '😄' :
                                                     journal.mood === 'happy' ? '😊' :
                                                     journal.mood === 'neutral' ? '😐' :
                                                     journal.mood === 'sad' ? '😢' : '😭'}
                                                </span>
                                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                                    {new Date(journal.entry_date).toLocaleDateString('id-ID')}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center mb-2">
                                            <span className="text-sm text-gray-600 dark:text-gray-300 mr-2">
                                                Stress Level:
                                            </span>
                                            <div className="flex space-x-1">
                                                {[...Array(10)].map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className={`w-2 h-2 rounded-full ${
                                                            i < journal.stress_level
                                                                ? 'bg-red-500'
                                                                : 'bg-gray-200 dark:bg-gray-600'
                                                        }`}
                                                    ></div>
                                                ))}
                                            </div>
                                            <span className="text-sm text-gray-600 dark:text-gray-300 ml-2">
                                                {journal.stress_level}/10
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
                                            {journal.content}
                                        </p>
                                        <button className="mt-3 bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors">
                                            Baca Lengkap
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <span className="text-4xl mb-4 block">📔</span>
                                <p>Tidak ada jurnal yang dibagikan</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppShell>
    );
}