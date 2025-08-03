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
    statistics: {
        totalReports: number;
        reportsByCategory: Array<{category: string; count: number}>;
        reportsByStatus: Array<{status: string; count: number}>;
        monthlyTrends: Array<{month: string; count: number}>;
        counselorWorkload: Array<{counselor_id: number; sessions: number; counselor?: {name: string}}>;
    };
    [key: string]: unknown;
}

export default function PrincipalDashboard({ user, statistics }: Props) {


    const getStatusColor = (status: string) => {
        switch (status) {
            case 'resolved': return 'bg-green-500';
            case 'escalated_to_bk': return 'bg-red-500';
            case 'personal_followup': return 'bg-blue-500';
            case 'monitoring': return 'bg-yellow-500';
            default: return 'bg-gray-500';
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

    const maxCategoryCount = Math.max(...statistics.reportsByCategory.map(item => item.count));
    const maxTrendCount = Math.max(...statistics.monthlyTrends.map(item => item.count));

    return (
        <AppShell>
            <Head title="Dasbor Strategis Sekolah - Kepala Sekolah" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-3xl">📊</span>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Dasbor Strategis Sekolah
                        </h1>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                        Selamat datang, {user.name}! Pantau kesehatan mental dan kesejahteraan siswa secara keseluruhan.
                    </p>
                    <div className="mt-3 inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                        🔐 Data Anonim & Agregat
                    </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Laporan</p>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{statistics.totalReports}</p>
                            </div>
                            <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3">
                                <span className="text-2xl">📈</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                            Semua kategori masalah siswa
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Rata-rata Harian</p>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                                    {Math.round(statistics.totalReports / 30)}
                                </p>
                            </div>
                            <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3">
                                <span className="text-2xl">📅</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                            Laporan per hari (30 hari terakhir)
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Sesi Konseling</p>
                                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                                    {statistics.counselorWorkload.reduce((sum, item) => sum + item.sessions, 0)}
                                </p>
                            </div>
                            <div className="bg-purple-100 dark:bg-purple-900 rounded-lg p-3">
                                <span className="text-2xl">🧠</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                            Total sesi konseling
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Tingkat Resolusi</p>
                                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                                    {statistics.totalReports > 0 ? Math.round(
                                        (statistics.reportsByStatus.find(s => s.status === 'resolved')?.count || 0) 
                                        / statistics.totalReports * 100
                                    ) : 0}%
                                </p>
                            </div>
                            <div className="bg-orange-100 dark:bg-orange-900 rounded-lg p-3">
                                <span className="text-2xl">✅</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                            Kasus yang berhasil diselesaikan
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Category Breakdown */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                            <span className="mr-2">📊</span>
                            Distribusi Masalah Siswa
                        </h2>
                        <div className="space-y-4">
                            {statistics.reportsByCategory.map((item, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <span className="text-xl">{getCategoryIcon(item.category)}</span>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {item.category === 'academic' ? 'Akademik' :
                                             item.category === 'social' ? 'Sosial' : 'Perilaku'}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div 
                                                className={`h-2 rounded-full ${
                                                    item.category === 'academic' ? 'bg-blue-500' :
                                                    item.category === 'social' ? 'bg-green-500' : 'bg-orange-500'
                                                }`}
                                                style={{ width: `${(item.count / maxCategoryCount) * 100}%` }}
                                            ></div>
                                        </div>
                                        <span className="font-bold text-gray-900 dark:text-white w-8 text-right">
                                            {item.count}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Status Overview */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                            <span className="mr-2">🎯</span>
                            Status Penanganan Kasus
                        </h2>
                        <div className="space-y-4">
                            {statistics.reportsByStatus.map((item, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-3 h-3 rounded-full ${getStatusColor(item.status)}`}></div>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {item.status === 'monitoring' ? 'Pemantauan' :
                                             item.status === 'personal_followup' ? 'Tindak Lanjut' :
                                             item.status === 'escalated_to_bk' ? 'Eskalasi BK' : 'Selesai'}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-sm text-gray-600 dark:text-gray-300">
                                            {statistics.totalReports > 0 ? Math.round((item.count / statistics.totalReports) * 100) : 0}%
                                        </span>
                                        <span className="font-bold text-gray-900 dark:text-white w-8 text-right">
                                            {item.count}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Monthly Trends */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                            <span className="mr-2">📈</span>
                            Tren Bulanan (12 Bulan Terakhir)
                        </h2>
                        <div className="space-y-3">
                            {statistics.monthlyTrends.map((item, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                                        {new Date(item.month + '-01').toLocaleDateString('id-ID', { 
                                            year: 'numeric', 
                                            month: 'long' 
                                        })}
                                    </span>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div 
                                                className="h-2 rounded-full bg-blue-500"
                                                style={{ width: `${maxTrendCount > 0 ? (item.count / maxTrendCount) * 100 : 0}%` }}
                                            ></div>
                                        </div>
                                        <span className="font-bold text-gray-900 dark:text-white w-6 text-right">
                                            {item.count}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Counselor Workload */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                            <span className="mr-2">👥</span>
                            Beban Kerja Konselor
                        </h2>
                        <div className="space-y-4">
                            {statistics.counselorWorkload.map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-purple-100 dark:bg-purple-900 rounded-full w-10 h-10 flex items-center justify-center">
                                            <span className="text-lg">🧠</span>
                                        </div>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {item.counselor?.name || `Konselor #${item.counselor_id}`}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-bold text-gray-900 dark:text-white text-lg">
                                            {item.sessions}
                                        </span>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            sesi konseling
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Export & Reports */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                                <span className="mr-2">📋</span>
                                Generator Laporan Eksekutif
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Unduh laporan komprehensif untuk presentasi dan evaluasi kinerja sistem konseling.
                            </p>
                        </div>
                        <div className="flex space-x-3">
                            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                                <span className="mr-2">📄</span>
                                Export PDF
                            </button>
                            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium">
                                <span className="mr-2">📊</span>
                                Export Excel
                            </button>
                        </div>
                    </div>
                </div>

                {/* Privacy Notice */}
                <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-start space-x-3">
                        <span className="text-2xl">🔒</span>
                        <div>
                            <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                                Privasi & Keamanan Data
                            </h4>
                            <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                Semua data yang ditampilkan bersifat anonim dan agregat. Identitas individual siswa tidak dapat 
                                diidentifikasi melalui dashboard ini, sesuai dengan kebijakan privasi sekolah.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}