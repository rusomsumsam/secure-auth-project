import {
    FiShield,
    FiAlertTriangle,
    FiCheckCircle,
    FiXCircle,
    FiBarChart2,
    FiActivity,
    FiFileText,
    FiLayers,
    FiTarget,
    FiTrendingUp
} from 'react-icons/fi';
import { FaShieldAlt, FaSkull } from 'react-icons/fa';

const Comparison = () => {
    const kpis = [
        {
            value: '8',
            label: 'Integrated Security Layers',
            note: 'Defined by the IWAPM architecture.'
        },
        {
            value: '9',
            label: 'Experimental Test Groups',
            note: 'PS, DB, BF, AR, GR, PR, SS, LI, LG.'
        },
        {
            value: '17/17',
            label: 'Reported Runtime Verification Passes',
            note: 'Runtime verification is reported separately from experimental effectiveness.'
        },
        {
            value: '2',
            label: 'Authentication Configurations',
            note: 'Baseline and IWAPM-Secured, evaluated under equivalent conditions.'
        }
    ];

    const testResults = [
        {
            id: 'PS',
            name: 'Password Storage',
            outcome: 'No plaintext password exposure in the inspected IWAPM-Secured database record.',
            metricLabel: 'Plaintext Exposure',
            metricValue: '0%',
            sample: '1 inspected record',
            progress: 0,
            positive: true
        },
        {
            id: 'DB',
            name: 'Database and Input Protection',
            outcome: '10/10 tested malicious or invalid inputs rejected.',
            metricLabel: 'Rejected Inputs',
            metricValue: '100%',
            sample: '10 tested inputs',
            progress: 100,
            positive: true
        },
        {
            id: 'BF',
            name: 'Brute Force',
            outcome: '5/5 tested post-threshold login attempts blocked.',
            metricLabel: 'Blocked Attempts',
            metricValue: '100%',
            sample: '5 post-threshold attempts',
            progress: 100,
            positive: true
        },
        {
            id: 'AR',
            name: 'Account Availability',
            outcome: '1/1 legitimate post-expiry login successful.',
            metricLabel: 'Successful Recovery',
            metricValue: '100%',
            sample: '1 post-expiry login',
            progress: 100,
            positive: true
        },
        {
            id: 'GR',
            name: 'Generic Response',
            outcome: '0/2 evaluated account-enumeration scenarios exposed account existence through response content.',
            metricLabel: 'Exposed Scenarios',
            metricValue: '0%',
            sample: '2 probe scenarios',
            progress: 0,
            positive: true
        },
        {
            id: 'PR',
            name: 'Password Reset',
            outcome: '0/3 tested invalid or reused reset-token attempts succeeded.',
            metricLabel: 'Successful Replay Attempts',
            metricValue: '0%',
            sample: '3 replay attempts',
            progress: 0,
            positive: true
        },
        {
            id: 'SS',
            name: 'Session Security',
            outcome: '0/2 tested stale-session reuse attempts succeeded.',
            metricLabel: 'Successful Reuse Attempts',
            metricValue: '0%',
            sample: '2 stale-session attempts',
            progress: 0,
            positive: true
        },
        {
            id: 'LI',
            name: 'Legitimate Input Compatibility',
            outcome: '5/5 tested legitimate inputs accepted.',
            metricLabel: 'Accepted Inputs',
            metricValue: '100%',
            sample: '5 legitimate inputs',
            progress: 100,
            positive: true
        },
        {
            id: 'LG',
            name: 'Security Logging',
            outcome: '15 inspected event records across six event types. 0/15 inspected records contained the specified plaintext authentication secrets.',
            metricLabel: 'Secret Leakage',
            metricValue: '0%',
            sample: '15 inspected records, 6 event types',
            progress: 0,
            positive: true
        }
    ];

    const performanceItems = [
        {
            title: 'bcrypt processing cost',
            note: 'Password hashing and verification introduce deliberate computational cost.'
        },
        {
            title: 'Request-rate evaluation',
            note: 'Endpoint rate limiters evaluate request volume per configured window.'
        },
        {
            title: 'Progressive authentication delays',
            note: 'Increasing delays are applied after repeated failed attempts.'
        },
        {
            title: 'Database-state operations',
            note: 'Failed-attempt counters, restriction timestamps, and token versions are persisted and verified.'
        },
        {
            title: 'Security-event logging overhead',
            note: 'Authentication lifecycle events are written to the security-event collection.'
        }
    ];

    const limitations = [
        'Controlled synthetic environment.',
        'Limited trial counts.',
        'Incomplete baseline functional equivalence.',
        'No quantitative performance benchmarking.',
        'No universal security guarantee.'
    ];

    const evaluationDimensions = [
        {
            title: 'Attack Resistance',
            description: 'Observed behaviour of both configurations under selected controlled attack and misuse scenarios.',
            icon: <FiAlertTriangle className="text-red-400 text-xl" />
        },
        {
            title: 'Performance Overhead',
            description: 'Operational cost introduced by the selected authentication-security controls.',
            icon: <FiActivity className="text-cyan-400 text-xl" />
        },
        {
            title: 'Legitimate-User Availability',
            description: 'Whether legitimate authentication and recovery access remain available under the evaluated conditions.',
            icon: <FiShield className="text-blue-400 text-xl" />
        }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-gray-100 selection:bg-cyan-500 selection:text-white">
            {/* Animated Background Grid */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent" />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                {/* Page Header */}
                <div className="relative mb-12">
                    <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl opacity-30" />

                    <div className="relative text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
                            <FiBarChart2 className="text-cyan-400 w-4 h-4" />
                            <span className="text-sm font-medium text-cyan-300">IWAPM Experimental Results Dashboard</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-blue-400 mb-4">
                            Baseline vs IWAPM-Secured: Experimental Results
                        </h1>

                        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Controlled Evaluation of Authentication Security, Performance Trade-Offs, and Legitimate-User Availability
                        </p>
                    </div>
                </div>

                {/* Experimental Overview */}
                <div className="mb-12">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                            Experimental Overview
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                            Runtime verification and experimental effectiveness are reported separately.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        {kpis.map((kpi) => (
                            <div
                                key={kpi.label}
                                className="bg-[#111118] rounded-xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all"
                            >
                                <div className="text-3xl font-bold text-cyan-300 mb-1">{kpi.value}</div>
                                <div className="text-white font-medium text-sm mb-2">{kpi.label}</div>
                                <p className="text-xs text-gray-400 leading-relaxed">{kpi.note}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Configuration Comparison Panels */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-12">
                    {/* Left Panel - Baseline */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />

                        <div className="relative bg-[#111118] rounded-2xl p-6 lg:p-8 border border-red-500/30 h-full">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                                    <FaSkull className="text-red-400 text-xl" />
                                </div>
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                                        Baseline Authentication Configuration
                                    </h2>
                                    <span className="text-xs text-red-400 font-medium">
                                        Controlled Experimental Baseline
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="bg-black/40 rounded-xl p-4 border border-red-500/10 flex items-start gap-3">
                                    <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                    <span className="text-gray-300 text-sm">Plaintext password storage in the baseline record</span>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-red-500/10 flex items-start gap-3">
                                    <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                    <span className="text-gray-300 text-sm">Limited server-side input validation</span>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-red-500/10 flex items-start gap-3">
                                    <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                    <span className="text-gray-300 text-sm">No throttling or account-lockout mechanism identified</span>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-red-500/10 flex items-start gap-3">
                                    <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                    <span className="text-gray-300 text-sm">No temporary restriction mechanism</span>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-red-500/10 flex items-start gap-3">
                                    <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                    <span className="text-gray-300 text-sm">No structured security-event logging</span>
                                </div>
                            </div>

                            <div className="mt-6 bg-red-500/5 rounded-xl p-4 border border-red-500/20 flex items-center justify-between">
                                <span className="text-gray-400 text-sm">Configuration Role</span>
                                <span className="inline-block text-xs font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full px-2.5 py-0.5">
                                    Controlled Baseline
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - IWAPM-Secured */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />

                        <div className="relative bg-[#111118] rounded-2xl p-6 lg:p-8 border border-cyan-500/30 h-full">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                                    <FaShieldAlt className="text-cyan-400 text-xl" />
                                </div>
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                                        IWAPM-Secured Authentication Configuration
                                    </h2>
                                    <span className="text-xs text-cyan-400 font-medium">
                                        Protected Experimental Configuration
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="bg-black/40 rounded-xl p-4 border border-cyan-500/10">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="text-gray-300 text-sm">bcrypt password hashing (cost 12)</span>
                                        <span className="inline-block text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2.5 py-0.5 whitespace-nowrap">
                                            Implemented
                                        </span>
                                    </div>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-cyan-500/10">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="text-gray-300 text-sm">HTTP-only JWT authentication</span>
                                        <span className="inline-block text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2.5 py-0.5 whitespace-nowrap">
                                            Implemented
                                        </span>
                                    </div>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-cyan-500/10">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="text-gray-300 text-sm">Request-rate limiting</span>
                                        <span className="inline-block text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2.5 py-0.5 whitespace-nowrap">
                                            Implemented
                                        </span>
                                    </div>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-cyan-500/10">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="text-gray-300 text-sm">Failed-attempt tracking and temporary restriction</span>
                                        <span className="inline-block text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2.5 py-0.5 whitespace-nowrap">
                                            Implemented
                                        </span>
                                    </div>
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 border border-cyan-500/10">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="text-gray-300 text-sm">Eight-layer IWAPM</span>
                                        <span className="inline-block text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2.5 py-0.5 whitespace-nowrap">
                                            Implemented
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 bg-cyan-500/5 rounded-xl p-4 border border-cyan-500/20 flex items-center justify-between">
                                <span className="text-gray-400 text-sm">Configuration Role</span>
                                <span className="inline-block text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2.5 py-0.5">
                                    Protected Configuration
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Experimental Results */}
                <div className="mb-12">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                            Experimental Results by Test Group
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                            Evidence-based outcomes for the nine evaluated test groups. Every metric is reported with its trial count or inspection sample.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                        {testResults.map((group) => (
                            <div
                                key={group.id}
                                className="bg-[#111118] rounded-xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10"
                            >
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0">
                                        <span className="text-cyan-300 font-bold text-sm tracking-wide">
                                            {group.id}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-white font-medium mb-1">
                                            {group.name}
                                        </h4>
                                        <span className="inline-block text-xs font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full px-2.5 py-0.5">
                                            {group.sample}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                                    {group.outcome}
                                </p>

                                <div className="mb-1 flex items-center justify-between text-xs">
                                    <span className="text-gray-400">{group.metricLabel}</span>
                                    <span className="text-cyan-300 font-medium">{group.metricValue}</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${group.positive ? 'bg-gradient-to-r from-cyan-400 to-blue-500' : 'bg-gradient-to-r from-red-400 to-red-500'}`}
                                        style={{ width: `${group.progress}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Visual Results */}
                <div className="mb-12 max-w-4xl mx-auto">
                    <div className="bg-[#111818] rounded-2xl p-6 lg:p-8 border border-white/10">
                        <div className="flex items-center gap-3 mb-6">
                            <FiLayers className="text-cyan-400 w-5 h-5" />
                            <h3 className="text-lg font-semibold text-white">
                                Visual Results Summary
                            </h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-gray-300">Rejected Inputs</span>
                                    <span className="text-cyan-300">10/10</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: '100%' }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-gray-300">Blocked Attempts</span>
                                    <span className="text-cyan-300">5/5</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: '100%' }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-gray-300">Successful Recovery</span>
                                    <span className="text-cyan-300">1/1</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: '100%' }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-gray-300">Successful Replay Attempts</span>
                                    <span className="text-cyan-300">0/5</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: '0%' }} />
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-gray-400 leading-relaxed mt-6">
                            A 0% successful attack rate is a positive security outcome and is not treated as a failed result.
                        </p>
                    </div>
                </div>

                {/* Performance Overhead */}
                <div className="mb-12 max-w-4xl mx-auto">
                    <div className="bg-[#111118] rounded-2xl p-6 lg:p-8 border border-white/10">
                        <div className="flex items-center gap-3 mb-6">
                            <FiActivity className="text-cyan-400 w-5 h-5" />
                            <h3 className="text-lg font-semibold text-white">
                                Performance Overhead (Qualitative)
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {performanceItems.map((item) => (
                                <div
                                    key={item.title}
                                    className="bg-black/40 rounded-xl p-4 border border-white/10"
                                >
                                    <div className="text-white font-medium text-sm mb-1">{item.title}</div>
                                    <p className="text-xs text-gray-400 leading-relaxed">{item.note}</p>
                                </div>
                            ))}
                        </div>

                        <p className="text-xs text-amber-300/90 mt-6">
                            Quantitative runtime overhead was not measured in the reported experiments.
                        </p>
                    </div>
                </div>

                {/* Research Limitations */}
                <div className="mb-12 max-w-4xl mx-auto">
                    <div className="bg-[#111118] rounded-2xl p-6 lg:p-8 border border-white/10">
                        <div className="flex items-center gap-3 mb-6">
                            <FiFileText className="text-cyan-400 w-5 h-5" />
                            <h3 className="text-lg font-semibold text-white">
                                Research Limitations
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                            {limitations.map((limitation) => (
                                <div
                                    key={limitation}
                                    className="flex items-start gap-2 border-b border-white/5 pb-3"
                                >
                                    <FiAlertTriangle className="text-amber-300 w-4 h-4 mt-0.5 shrink-0" />
                                    <span className="text-gray-300 text-sm">{limitation}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Primary Comparative Evaluation Dimensions */}
                <div className="mb-12">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                            Primary Comparative Evaluation Dimensions
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                            The three research dimensions used to evaluate both configurations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                        {evaluationDimensions.map((dim) => (
                            <div
                                key={dim.title}
                                className="bg-[#111118] rounded-xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all"
                            >
                                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4">
                                    {dim.icon}
                                </div>
                                <h4 className="text-white font-semibold mb-2">
                                    {dim.title}
                                </h4>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {dim.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Conclusion Section */}
                <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 max-w-3xl mx-auto text-center">
                    <FiShield className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-3">
                        Evidence-Based Comparative Conclusion
                    </h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                        Across the nine test groups, the IWAPM-Secured configuration demonstrated
                        stronger resistance across the evaluated security dimensions while preserving
                        the evaluated legitimate-user workflows. These results are reported within
                        the scope of the controlled experimental environment and its limited trial counts.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                            <FiLayers className="w-3 h-3" />
                            Equivalent Conditions
                        </span>
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                            <FiTarget className="w-3 h-3" />
                            Bounded Claims
                        </span>
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                            <FiTrendingUp className="w-3 h-3" />
                            Measured Evidence
                        </span>
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                            <FiCheckCircle className="w-3 h-3" />
                            Evidence-Based Conclusions
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Comparison;