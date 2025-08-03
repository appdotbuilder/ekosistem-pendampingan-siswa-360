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
    children: Array<{
        student_id: number;
        student_name: string;
        accessible_cases: number[];
        invited_at: string;
        accepted_at: string;
    }>;
    accessibleCases: Array<{
        id: number;
        student: {name: string};
        counselor?: {name: string};
        category: string;
        priority: string;
        status: string;
        description: string;
        created_at: string;
    }>;
    [key: string]: unknown;
}

export default function ParentDashboard({ user, children, accessibleCases }: Props) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            case 'escalated_to_bk': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
            case 'personal_followup': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
            default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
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
            <Head title="Jendela Kemitraan - Dashboard Orang Tua" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <span className="text-3xl">🤝</span>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Jendela Kemitraan
                        </h1>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                        Selamat datang, {user.name}! Akses informasi penting tentang perkembangan anak Anda di sekolah.
                    </p>
                    <div className="mt-3 inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                        🎯 Akses Berbasis Undangan Sekolah
                    </div>
                </div>

                {/* Children Overview */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <span className="mr-2">👨‍👩‍👧‍👦</span>
                        Anak Anda di Sekolah
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {children.map((child, index) => (
                            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-12 h-12 flex items-center justify-center">
                                        <span className="text-2xl">👨‍🎓</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">
                                            {child.student_name}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                            {child.accessible_cases?.length || 0} kasus dapat diakses
                                        </p>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                    <p>Diundang: {new Date(child.invited_at).toLocaleDateString('id-ID')}</p>
                                    <p>Bergabung: {new Date(child.accepted_at).toLocaleDateString('id-ID')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Accessible Cases */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                            <span className="mr-2">📋</span>
                            Ringkasan & Rencana Aksi
                        </h2>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            {accessibleCases.length} kasus yang dapat diakses
                        </div>
                    </div>

                    {accessibleCases.length > 0 ? (
                        <div className="space-y-6">
                            {accessibleCases.map((case_, index) => (
                                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center space-x-4">
                                            <span className="text-2xl">{getCategoryIcon(case_.category)}</span>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                                                    {case_.student.name}
                                                </h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                                    {case_.category === 'academic' ? 'Masalah Akademik' :
                                                     case_.category === 'social' ? 'Masalah Sosial' : 'Masalah Perilaku'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <span className="text-lg">{getPriorityIcon(case_.priority)}</span>
                                            <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(case_.status)}`}>
                                                {case_.status === 'monitoring' ? '👀 Pemantauan' :
                                                 case_.status === 'personal_followup' ? '📞 Tindak Lanjut' :
                                                 case_.status === 'escalated_to_bk' ? '🧠 Konseling BK' : '✅ Selesai'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
                                        <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
                                            📝 Ringkasan Situasi
                                        </h4>
                                        <p className="text-sm text-blue-700 dark:text-blue-300">
                                            {case_.description}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                            <h4 className="font-medium text-green-800 dark:text-green-200 mb-2 flex items-center">
                                                <span className="mr-2">🎯</span>
                                                Rencana Aksi Sekolah
                                            </h4>
                                            <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                                                {case_.status === 'monitoring' && (
                                                    <>
                                                        <li>• Pemantauan aktif oleh wali kelas</li>
                                                        <li>• Observasi perkembangan harian</li>
                                                        <li>• Komunikasi reguler dengan guru mata pelajaran</li>
                                                    </>
                                                )}
                                                {case_.status === 'personal_followup' && (
                                                    <>
                                                        <li>• Konseling personal dengan wali kelas</li>
                                                        <li>• Program dukungan akademik tambahan</li>
                                                        <li>• Koordinasi dengan mata pelajaran terkait</li>
                                                    </>
                                                )}
                                                {case_.status === 'escalated_to_bk' && (
                                                    <>
                                                        <li>• Sesi konseling dengan guru BK</li>
                                                        <li>• Assessment psikologis mendalam</li>
                                                        <li>• Rencana intervensi terstruktur</li>
                                                    </>
                                                )}
                                                {case_.status === 'resolved' && (
                                                    <>
                                                        <li>• ✅ Masalah berhasil diselesaikan</li>
                                                        <li>• Monitoring berkelanjutan</li>
                                                        <li>• Evaluasi perkembangan positif</li>
                                                    </>
                                                )}
                                            </ul>
                                        </div>

                                        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                                            <h4 className="font-medium text-purple-800 dark:text-purple-200 mb-2 flex items-center">
                                                <span className="mr-2">🏠</span>
                                                Saran untuk Orang Tua
                                            </h4>
                                            <ul className="text-sm text-purple-700 dark:text-purple-300 space-y-1">
                                                {case_.category === 'academic' && (
                                                    <>
                                                        <li>• Ciptakan lingkungan belajar yang kondusif</li>
                                                        <li>• Berikan dukungan dan motivasi positif</li>
                                                        <li>• Komunikasi terbuka tentang kesulitan belajar</li>
                                                    </>
                                                )}
                                                {case_.category === 'social' && (
                                                    <>
                                                        <li>• Dengarkan cerita anak tentang pergaulan</li>
                                                        <li>• Ajarkan keterampilan sosial yang baik</li>
                                                        <li>• Fasilitasi aktivitas sosial yang positif</li>
                                                    </>
                                                )}
                                                {case_.category === 'behavioral' && (
                                                    <>
                                                        <li>• Terapkan konsistensi dalam aturan</li>
                                                        <li>• Berikan contoh perilaku yang baik</li>
                                                        <li>• Diskusi terbuka tentang konsekuensi</li>
                                                    </>
                                                )}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-600">
                                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                            <span>📅 {new Date(case_.created_at).toLocaleDateString('id-ID')}</span>
                                            {case_.counselor && (
                                                <>
                                                    <span>•</span>
                                                    <span>🧠 Konselor: {case_.counselor.name}</span>
                                                </>
                                            )}
                                        </div>
                                        <div className="flex space-x-2">
                                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                                                Diskusi dengan Sekolah
                                            </button>
                                            <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">
                                                Laporan Progress
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            <span className="text-6xl mb-4 block">🎉</span>
                            <h3 className="text-lg font-medium mb-2">Tidak Ada Kasus Aktif</h3>
                            <p className="mb-6">
                                Anak Anda dalam kondisi baik dan tidak ada masalah yang perlu perhatian khusus saat ini.
                            </p>
                            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 max-w-md mx-auto">
                                <p className="text-sm text-green-700 dark:text-green-300">
                                    Terus jaga komunikasi yang baik dengan anak dan sekolah untuk menjaga 
                                    perkembangan positif ini! 🌟
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Communication Tips */}
                <div className="mt-8 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-xl p-6 border border-orange-200 dark:border-orange-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <span className="mr-2">💡</span>
                        Tips Komunikasi Efektif dengan Anak
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                            <div className="text-2xl mb-2">👂</div>
                            <h4 className="font-medium text-gray-900 dark:text-white mb-1">Dengarkan Aktif</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Berikan perhatian penuh saat anak bercerita tentang hari mereka
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                            <div className="text-2xl mb-2">🤗</div>
                            <h4 className="font-medium text-gray-900 dark:text-white mb-1">Tanpa Penghakiman</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Ciptakan lingkungan aman untuk anak mengekspresikan diri
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                            <div className="text-2xl mb-2">🌟</div>
                            <h4 className="font-medium text-gray-900 dark:text-white mb-1">Dukungan Positif</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Fokus pada kekuatan dan progress positif anak
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}