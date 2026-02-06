import { useEffect, useState, useCallback } from 'react'
import { useLanguage } from '../context/LanguageContext'



interface DocStats {
    totalFiles: number;
}

interface OverviewProps {
    setActiveTab?: (tab: string) => void;
}

export default function Overview({ setActiveTab }: OverviewProps) {
    const { t, language } = useLanguage()

    const [docStats, setDocStats] = useState<DocStats>({ totalFiles: 0 })
    const [loading, setLoading] = useState(true)

    // Hoist loadData to be accessible by manual sync
    const loadData = useCallback(async (isManualSync = false) => {
        setLoading(isManualSync ? false : true)
        if (isManualSync) setLoading(true);

        try {
            const timestamp = isManualSync || typeof window !== 'undefined' && window.location.hostname !== 'localhost'
                ? `?t=${Date.now()}`
                : '';

            // 1. Load Doc Stats - ONLY load what we need
            const resDocs = await fetch(`/data/compliance_docs.json${timestamp}`)
            if (resDocs.ok) {
                const data = await resDocs.json()
                setDocStats({ totalFiles: data.totalFiles || 0 })
            }

        } catch (err) {
            console.error("Error loading dashboard data:", err)
        } finally {
            setLoading(false)
        }
    }, [language])

    useEffect(() => {
        loadData()
    }, [loadData])

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        )
    }

    const lastSync = new Date().toLocaleString()

    return (
        <div className="space-y-6 animate-fade-in text-left">
            {/* Header / Welcome */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4 mb-4">
                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-gray-900">
                            {t('overview.title') || 'Panel de Control'}
                        </h2>
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-gray-100 text-gray-500 border border-gray-200">
                            v2.1
                        </span>
                    </div>
                    <p className="text-gray-500 mt-1">
                        {t('overview.subtitle') || 'System Integration & Status'}
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 px-3 py-1.5 rounded-full border border-green-200 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <strong>System Online</strong>
                </div>
            </div>

            {/* Main Action & Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* 1. Sync & Integrations Panel */}
                <div className="card border-t-4 border-t-purple-600 shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        🤖 AI & NotebookLM Integration
                    </h3>

                    <div className="space-y-4">
                        <div className="p-4 bg-gradient-to-br from-purple-50 to-white rounded-xl border border-purple-100">
                            <div className="flex items-start gap-4 mb-4">
                                <div className="bg-white p-3 rounded-lg shadow-sm text-2xl border border-purple-50">
                                    📓
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-purple-900">NLTS-PR Notebook</h4>
                                    <p className="text-xs text-purple-600 mt-1">
                                        Linked to NLTS Google Drive
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className={`w-1.5 h-1.5 rounded-full ${docStats.totalFiles > 0 ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                                        <span className="text-xs text-gray-500">
                                            {docStats.totalFiles > 0 ? `${docStats.totalFiles} Documents Indexed` : 'Waiting for Sync...'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => loadData(true)}
                                disabled={loading}
                                className={`w-full py-2.5 px-4 rounded-lg font-medium text-white shadow-sm flex items-center justify-center gap-2 transition-all
                                    ${loading
                                        ? 'bg-purple-400 cursor-not-allowed'
                                        : 'bg-purple-600 hover:bg-purple-700 hover:shadow-md active:scale-95'}`}
                            >
                                <span className={loading ? 'animate-spin' : ''}>↻</span>
                                {loading ? 'Syncing...' : (t('overview.syncNow') || 'Sync NotebookLM Data')}
                            </button>
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-400 px-2">
                            <span>Last Synchronization:</span>
                            <span className="font-mono">{lastSync}</span>
                        </div>
                    </div>
                </div>

                {/* 2. System Quick Actions */}
                <div className="card">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        ⚡ {t('overview.quickActions')}
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                        <button
                            className="btn btn-secondary w-full text-left justify-between group"
                            onClick={() => setActiveTab && setActiveTab('financials')}
                        >
                            <span>Detailed Financial Analysis</span>
                            <span className="text-gray-400 group-hover:text-purple-600 transition-colors">→</span>
                        </button>
                        <button
                            className="btn btn-secondary w-full text-left justify-between group"
                            onClick={() => setActiveTab && setActiveTab('statements')}
                        >
                            <span>View Financial Statements</span>
                            <span className="text-gray-400 group-hover:text-purple-600 transition-colors">→</span>
                        </button>
                        <button
                            className="btn btn-secondary w-full text-left justify-between group"
                            onClick={() => setActiveTab && setActiveTab('compliance')}
                        >
                            <span>Compliance Tracker</span>
                            <span className="text-gray-400 group-hover:text-purple-600 transition-colors">→</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Secondary Status Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Financial Data Status */}
                <div className="card flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        📊
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Financial Data Source</div>
                        <div className="font-semibold text-gray-900">NLTS-PR FS 12 31 2024.xlsm</div>
                    </div>
                </div>

                {/* Compliance Status */}
                <div className="card flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                        chk
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Compliance Docs</div>
                        <div className="font-semibold text-gray-900">{docStats.totalFiles} Documents Indexed</div>
                    </div>
                </div>

                {/* Drive Status */}
                <div className="card flex items-center gap-4">
                    <div className="p-3 bg-amber-100 text-amber-600 rounded-lg">
                        📂
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Drive Connection</div>
                        <div className="font-semibold text-gray-900">Active (Shared)</div>
                    </div>
                </div>
            </div>

        </div>
    )
}

