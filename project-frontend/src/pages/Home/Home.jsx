import { Link } from 'react-router-dom';
import {
    FiShield,
    FiAlertTriangle,
    FiBarChart2,
    FiArrowRight,
    FiCheckCircle,
    FiXCircle,
    FiCode,
    FiActivity,
    FiLayers,
    FiLock
} from 'react-icons/fi';
import { FaShieldAlt, FaSkull } from 'react-icons/fa';

const Home = () => {
    const kpis = [
        {
            value: '8',
            label: 'IWAPM Protection Layers',
            note: 'Literature-derived defence-in-depth architecture.'
        },
        {
            value: '9',
            label: 'Experimental Test Groups',
            note: 'PS, DB, BF, AR, GR, PR, SS, LI, LG.'
        },
        {
            value: '17/17',
            label: 'Reported Runtime Verification Passes',
            note: 'Reported runtime verification; not a universal security proof.'
        },
        {
            value: '2',
            label: 'Authentication Configurations',
            note: 'Baseline and IWAPM-Secured.'
        }
    ];

    const findings = [
        {
            label: 'Malicious-Input Rejection',
            value: '100%',
            sample: '10/10',
            description: 'Evaluated invalid or malicious inputs rejected.'
        },
        {
            label: 'Post-Threshold Attack Blocking',
            value: '100%',
            sample: '5/5',
            description: 'Evaluated post-threshold login attempts blocked.'
        },
        {
            label: 'Token/Session Replay Success',
            value: '0%',
            sample: '0/5',
            description: 'Evaluated reset-token or stale-session reuse attempts succeeded.'
        },
        {
            label: 'Legitimate-Input Acceptance',
            value: '100%',
            sample: '5/5',
            description: 'Evaluated legitimate inputs accepted.'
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
                {/* Hero Section */}
                <div className="relative mb-16 lg:mb-24">
                    <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl opacity-30" />

                    <div className="relative text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
                            <FiLock className="text-cyan-400 w-4 h-4" />
                            <span className="text-sm font-medium text-cyan-300">
                                Controlled Authentication-Security Research Prototype
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-blue-400 mb-6 leading-tight">
                            Integrated Web Authentication Protection Model
                        </h1>

                        <p className="text-lg sm:text-xl text-cyan-200/90 font-medium max-w-3xl mx-auto mb-4">
                            An Eight-Layer Defence-in-Depth Framework for Controlled Authentication-Security Evaluation
                        </p>

                        <div className="max-w-3xl mx-auto mb-8">
                            <p className="text-sm sm:text-base text-gray-400 italic leading-relaxed border-l-2 border-cyan-500/30 pl-4 text-left">
                                Experimental Evaluation of the Integrated Web Authentication Protection Model (IWAPM) through Controlled Attack Simulation: A Comparative Study of Baseline and Secured Web Authentication
                            </p>
                        </div>

                        <p className="text-base sm:text-lg text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed">
                            A controlled comparative research prototype evaluating integrated
                            authentication-security mechanisms across credential protection, online
                            attacks, account availability, password recovery, session security, and
                            security monitoring.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/insecure"
                                className="group inline-flex items-center gap-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 px-8 py-3.5 rounded-xl font-medium transition-all hover:scale-105"
                            >
                                <FiAlertTriangle className="w-5 h-5" />
                                <span>Explore Baseline</span>
                                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                to="/secure"
                                className="group inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-8 py-3.5 rounded-xl font-medium transition-all hover:scale-105 shadow-lg shadow-cyan-500/25"
                            >
                                <FiShield className="w-5 h-5" />
                                <span>Explore IWAPM-Secured</span>
                                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                to="/comparison"
                                className="group inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/30 text-gray-300 hover:text-blue-300 px-8 py-3.5 rounded-xl font-medium transition-all hover:scale-105"
                            >
                                <FiBarChart2 className="w-5 h-5 text-blue-400" />
                                <span>View Experimental Comparison</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Research Overview */}
                <div className="mb-16 lg:mb-24">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                            Research Overview
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                            Reported runtime verification is distinguished from experimental security
                            effectiveness.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
                        {kpis.map((kpi) => (
                            <div
                                key={kpi.label}
                                className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/5"
                            >
                                <div className="text-3xl font-bold text-cyan-300 mb-1">
                                    {kpi.value}
                                </div>
                                <div className="text-white font-medium text-sm mb-2">
                                    {kpi.label}
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed">
                                    {kpi.note}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Evaluation Dimensions */}
                <div className="mb-16 lg:mb-24">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                            Evaluation Dimensions
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                            The three research dimensions used to evaluate both configurations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/5">
                            <div className="flex items-center gap-2 text-red-400 mb-3">
                                <FiAlertTriangle className="w-4 h-4" />
                                <span className="text-sm font-semibold">Attack Resistance</span>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Evaluates selected authentication attacks and misuse scenarios through
                                controlled experimental testing.
                            </p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/5">
                            <div className="flex items-center gap-2 text-cyan-400 mb-3">
                                <FiActivity className="w-4 h-4" />
                                <span className="text-sm font-semibold">Performance Overhead</span>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Qualitatively examines additional processing and operational costs
                                introduced by the integrated security controls.
                            </p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/5">
                            <div className="flex items-center gap-2 text-blue-400 mb-3">
                                <FiLayers className="w-4 h-4" />
                                <span className="text-sm font-semibold">Legitimate-User Availability</span>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Evaluates legitimate authentication access, restriction expiry, recovery,
                                and valid-input compatibility.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Configuration Cards */}
                <div className="mb-16 lg:mb-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            Research Configuration Framework
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Two functionally comparable core authentication workflows are evaluated
                            through a controlled comparative configuration.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                        {/* Baseline */}
                        <div className="group relative bg-[#111118] rounded-2xl p-8 border border-red-500/20 hover:border-red-500/40 transition-all hover:shadow-xl hover:shadow-red-500/10">
                            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                                        <FaSkull className="text-red-400 text-2xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">
                                            Baseline Authentication Configuration
                                        </h3>
                                        <span className="text-xs text-red-400 font-medium">
                                            Controlled Research Reference
                                        </span>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    A functionally comparable authentication configuration containing
                                    selected experimental weaknesses required for controlled evaluation.
                                </p>

                                <ul className="space-y-2.5 mb-6">
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Selected Experimental Weaknesses</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Plaintext Password Storage</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Limited Server-Side Validation</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiXCircle className="text-red-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>No Corresponding Attempt-Control Mechanisms</span>
                                    </li>
                                </ul>

                                <Link
                                    to="/insecure"
                                    className="inline-flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 px-6 py-2.5 rounded-lg transition-all group-hover:scale-105"
                                >
                                    <span>Explore Baseline</span>
                                    <FiArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* IWAPM-Secured */}
                        <div className="group relative bg-[#111118] rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:shadow-xl hover:shadow-cyan-500/10">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                                        <FaShieldAlt className="text-cyan-400 text-2xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">
                                            IWAPM-Secured Authentication
                                        </h3>
                                        <span className="text-xs text-cyan-400 font-medium">
                                            Proposed Protection Model
                                        </span>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    A literature-derived defence-in-depth authentication configuration
                                    organised around eight coordinated IWAPM protection layers.
                                </p>

                                <ul className="space-y-2.5 mb-6">
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-cyan-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Eight Coordinated Protection Layers</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-cyan-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>bcrypt Credential Protection</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-cyan-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Request Throttling and Progressive Delay</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-cyan-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Protected Password Recovery and JWT Sessions</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-cyan-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Structured Security-Event Monitoring</span>
                                    </li>
                                </ul>

                                <Link
                                    to="/secure"
                                    className="inline-flex items-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 px-6 py-2.5 rounded-lg transition-all group-hover:scale-105"
                                >
                                    <span>Explore IWAPM</span>
                                    <FiArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Experimental Comparison */}
                        <div className="group relative bg-[#111118] rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-xl hover:shadow-blue-500/10">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                        <FiBarChart2 className="text-blue-400 text-2xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">
                                            Controlled Experimental Comparison
                                        </h3>
                                        <span className="text-xs text-blue-400 font-medium">
                                            Evaluation Framework
                                        </span>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    Functionally comparable core authentication workflows are evaluated
                                    through equivalent controlled experimental test scenarios.
                                </p>

                                <ul className="space-y-2.5 mb-6">
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-blue-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Nine Experimental Test Groups</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-blue-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Controlled Synthetic Testing</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-blue-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Reported Comparative Findings</span>
                                    </li>
                                    <li className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <FiCheckCircle className="text-blue-400 w-4 h-4 mt-0.5 shrink-0" />
                                        <span>Evidence-Based Evaluation</span>
                                    </li>
                                </ul>

                                <Link
                                    to="/comparison"
                                    className="inline-flex items-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 px-6 py-2.5 rounded-lg transition-all group-hover:scale-105"
                                >
                                    <span>View Experimental Comparison</span>
                                    <FiArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Experimental Findings */}
                <div className="mb-16 lg:mb-24">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                            Reported Experimental Findings
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                            Evidence reported in the final thesis from the controlled comparative
                            evaluation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
                        {findings.map((item) => (
                            <div
                                key={item.label}
                                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/5"
                            >
                                <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">
                                    {item.label}
                                </div>
                                <div className="text-3xl font-bold text-cyan-300 mb-1">
                                    {item.value}
                                </div>
                                <div className="text-xs text-gray-400 mb-2">
                                    {item.sample}
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 max-w-5xl mx-auto">
                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
                            <FiAlertTriangle className="text-amber-300 w-5 h-5 mt-0.5 shrink-0" />
                            <p className="text-xs text-amber-100/80 leading-relaxed">
                                Findings are limited to the evaluated controlled experimental scenarios.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Research Limitations */}
                <div className="mb-16 lg:mb-24 max-w-4xl mx-auto">
                    <div className="bg-[#111118] border border-white/10 rounded-2xl p-6 lg:p-8">
                        <div className="flex items-center gap-3 mb-4">
                            <FiCode className="text-cyan-400 w-5 h-5" />
                            <h3 className="text-lg font-semibold text-white">
                                Research Limitations
                            </h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            The experimental findings are based on synthetic accounts and controlled
                            test scenarios. Complete functional equivalence was not established across
                            all authentication workflows. Quantitative performance overhead was not
                            measured.
                        </p>
                    </div>
                </div>

                {/* Controlled Research Environment */}
                <div className="mt-20 text-center">
                    <div className="inline-block bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-8 border border-white/5 max-w-3xl text-left">
                        <div className="flex items-center gap-3 mb-4 justify-center">
                            <FiCode className="w-8 h-8 text-cyan-400" />
                            <h3 className="text-xl font-bold text-white">
                                Controlled Research Environment
                            </h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed text-center">
                            This prototype is intended exclusively for authorised academic
                            experimentation. The baseline configuration contains intentional experimental
                            weaknesses and must be used only within the isolated research environment
                            using synthetic accounts, synthetic credentials, and synthetic application
                            data.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                                <FiCheckCircle className="w-3 h-3" />
                                Authorised Environment
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1">
                                <FiCheckCircle className="w-3 h-3" />
                                Synthetic Data Only
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                                <FiCheckCircle className="w-3 h-3" />
                                Research Use Only
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;