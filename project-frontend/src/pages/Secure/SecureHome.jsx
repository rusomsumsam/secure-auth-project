import { Link } from 'react-router-dom';
import {
    FiShield,
    FiCheckCircle,
    FiLock,
    FiArrowRight,
    FiClock,
    FiCode,
    FiDatabase,
    FiUserCheck,
    FiAlertCircle,
    FiShieldOff,
    FiActivity,
    FiHome,
    FiLayers,
    FiTarget
} from 'react-icons/fi';
import { FaShieldAlt, FaUserShield } from 'react-icons/fa';

const SecureHome = () => {
    const kpis = [
        {
            value: '8',
            label: 'Integrated Protection Layers',
            note: 'Literature-derived IWAPM architecture.'
        },
        {
            value: '17/17',
            label: 'Reported Runtime Verification Passes',
            note: 'Reported runtime verification; not a universal security proof.'
        },
        {
            value: '9',
            label: 'Experimental Test Groups',
            note: 'PS, DB, BF, AR, GR, PR, SS, LI, LG.'
        },
        {
            value: '3',
            label: 'Primary Evaluation Dimensions',
            note: 'Attack Resistance, Performance Overhead, Legitimate-User Availability.'
        }
    ];

    const layers = [
        {
            name: 'Input-Protection Layer',
            responsibility: 'Reject invalid or malicious authentication input before processing.',
            mechanism: 'Authoritative server-side validation of types, required fields, email format, length and password composition.',
            evidence: '10/10 evaluated invalid or malicious inputs rejected. 5/5 evaluated legitimate inputs accepted.',
            status: 'Runtime-Verified',
            icon: <FiCode className="text-cyan-400 text-xl" />
        },
        {
            name: 'Database-Access Protection Layer',
            responsibility: 'Reduce database-query manipulation risk during authentication operations.',
            mechanism: 'MongoDB/Mongoose model-based operations with server-side input-type validation.',
            evidence: 'Evaluated within tested scope; no comprehensive NoSQL-injection resistance is claimed.',
            status: 'Evaluated Within Tested Scope',
            icon: <FiDatabase className="text-cyan-400 text-xl" />
        },
        {
            name: 'Credential-Protection Layer',
            responsibility: 'Protect stored credentials against direct disclosure.',
            mechanism: 'bcryptjs password hashing with cost factor 12 and per-user salt generation.',
            evidence: 'No plaintext exposure in the inspected secured database record.',
            status: 'Runtime-Verified',
            icon: <FiLock className="text-cyan-400 text-xl" />
        },
        {
            name: 'Online-Attack Protection Layer',
            responsibility: 'Limit repeated authentication attempts.',
            mechanism: 'express-rate-limit (10 login requests per 60 s) with progressive delay (800 ms and 1,600 ms) and temporary restriction after five failures.',
            evidence: '5/5 tested post-threshold attempts blocked.',
            status: 'Runtime-Verified',
            icon: <FiClock className="text-cyan-400 text-xl" />
        },
        {
            name: 'Account-Availability Protection Layer',
            responsibility: 'Avoid indefinite account lockout while mitigating attacks.',
            mechanism: 'Five-minute temporary restriction with automatic expiry.',
            evidence: '1/1 legitimate post-expiry login successful.',
            status: 'Runtime-Verified',
            icon: <FiUserCheck className="text-cyan-400 text-xl" />
        },
        {
            name: 'Information-Disclosure Protection Layer',
            responsibility: 'Reduce unnecessary account-existence disclosure.',
            mechanism: 'Generic login and password-recovery responses.',
            evidence: '0/2 evaluated account-enumeration probes disclosed account existence through response content.',
            status: 'Runtime-Verified',
            icon: <FiAlertCircle className="text-cyan-400 text-xl" />
        },
        {
            name: 'Recovery and Session-Protection Layer',
            responsibility: 'Protect password recovery and authenticated sessions.',
            mechanism: 'SHA-256-hashed reset tokens, 15-minute token validity, HTTP-only JWT cookies, token-version-based session invalidation.',
            evidence: '0/3 successful reset-token reuse attempts. 0/2 successful stale-session reuse attempts.',
            status: 'Runtime-Verified',
            icon: <FiShieldOff className="text-cyan-400 text-xl" />
        },
        {
            name: 'Security-Monitoring Layer',
            responsibility: 'Provide structured authentication-event visibility.',
            mechanism: 'Structured MongoDB SecurityEvent logging with privacy-preserving fields.',
            evidence: '15 inspected records across six event types. No plaintext passwords, raw reset tokens, or JWT values observed in the inspected sample.',
            status: 'Reported Experimental Evidence',
            icon: <FiActivity className="text-cyan-400 text-xl" />
        }
    ];

    const dimensions = [
        {
            title: 'Attack Resistance',
            description: 'Observed behaviour under selected controlled attack and misuse scenarios.'
        },
        {
            title: 'Performance Overhead',
            description: 'Operational cost introduced by the selected authentication-security controls.'
        },
        {
            title: 'Legitimate-User Availability',
            description: 'Availability of legitimate authentication and recovery access under evaluated conditions.'
        }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-gray-100 selection:bg-cyan-500 selection:text-white">
            {/* Animated Background Grid */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/10 to-transparent" />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <FiHome className="w-4 h-4" />
                    <span>Back to Home</span>
                </Link>

                {/* Hero Section */}
                <div className="relative mb-16 lg:mb-24">
                    <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl opacity-30" />

                    <div className="relative text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
                            <FiShield className="text-cyan-400 w-4 h-4" />
                            <span className="text-sm font-medium text-cyan-300">IWAPM Experimental Configuration</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-400">
                                IWAPM-Secured Authentication Configuration
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed">
                            An eight-layer, literature-derived defence-in-depth architecture integrating
                            complementary web-authentication security controls within a controlled
                            experimental system.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/secure/register"
                                className="group inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-8 py-3.5 rounded-xl font-medium transition-all hover:scale-105 shadow-lg shadow-cyan-500/25"
                            >
                                <FiUserCheck className="w-5 h-5" />
                                <span>Register</span>
                                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                to="/secure/login"
                                className="group inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-3.5 rounded-xl font-medium transition-all hover:scale-105"
                            >
                                <FiLock className="w-5 h-5 text-cyan-400" />
                                <span>Login</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Research Overview */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                            Research Overview
                        </h2>
                        <p className="text-gray-400 max-w-3xl mx-auto text-sm">
                            Reported runtime verification is distinguished from experimental effectiveness.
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

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                        {dimensions.map((dim) => (
                            <div
                                key={dim.title}
                                className="bg-black/40 rounded-xl p-4 border border-white/10"
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <FiTarget className="text-cyan-400 w-4 h-4" />
                                    <span className="text-white font-medium text-sm">{dim.title}</span>
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed">{dim.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Eight Protection Layers */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                            IWAPM Protection Layers
                        </h2>
                        <p className="text-gray-400 max-w-3xl mx-auto">
                            The IWAPM-Secured configuration is organised around eight literature-derived
                            protection layers. Each card reports its responsibility, implemented mechanism,
                            and the evidence reported within the tested scope.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                        {layers.map((layer) => (
                            <div
                                key={layer.name}
                                className="group bg-[#111118] rounded-xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10"
                            >
                                <div className="flex items-start gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0">
                                        {layer.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-white font-medium mb-1">{layer.name}</h4>
                                        <span className="inline-block text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-2.5 py-0.5">
                                            {layer.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2 text-sm">
                                    <div>
                                        <span className="text-gray-500 text-xs uppercase tracking-wide">Responsibility</span>
                                        <p className="text-gray-300 leading-relaxed">{layer.responsibility}</p>
                                    </div>
                                    <div>
                                        <span className="text-gray-500 text-xs uppercase tracking-wide">Mechanism</span>
                                        <p className="text-gray-400 leading-relaxed">{layer.mechanism}</p>
                                    </div>
                                    <div>
                                        <span className="text-gray-500 text-xs uppercase tracking-wide">Reported Evidence</span>
                                        <p className="text-cyan-200/90 leading-relaxed">{layer.evidence}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Research Status */}
                <div className="bg-[#111118] border border-cyan-500/30 rounded-2xl p-8 mb-16">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0">
                            <FaShieldAlt className="text-cyan-400 text-2xl" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Research Status</h3>
                            <p className="text-gray-400 leading-relaxed">
                                The IWAPM-Secured configuration has been implemented and evaluated through
                                reported runtime verification and controlled experimental testing. The findings
                                support the operation of the selected authentication security controls within
                                the defined research scope.
                            </p>
                            <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-400">
                                <span className="flex items-center gap-1.5 text-cyan-400">
                                    <FiLayers className="w-4 h-4" />
                                    Literature-Derived Architecture
                                </span>
                                <span className="flex items-center gap-1.5 text-cyan-400">
                                    <FiCheckCircle className="w-4 h-4" />
                                    Runtime-Verified
                                </span>
                                <span className="flex items-center gap-1.5 text-cyan-400">
                                    <FiActivity className="w-4 h-4" />
                                    Reported Experimental Evidence
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Experimental Transparency */}
                <div className="mb-16 max-w-4xl mx-auto">
                    <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-6 flex items-start gap-3">
                        <FiAlertCircle className="text-amber-300 w-5 h-5 mt-0.5 shrink-0" />
                        <p className="text-sm text-amber-100/80 leading-relaxed">
                            Experimental findings are based on controlled synthetic test scenarios. The
                            results do not establish universal attack resistance. Quantitative performance
                            overhead was not measured.
                        </p>
                    </div>
                </div>

                {/* Purpose */}
                <div className="text-center">
                    <div className="inline-block bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 max-w-3xl text-left">
                        <div className="flex items-center gap-3 mb-4 justify-center">
                            <FaUserShield className="w-8 h-8 text-cyan-400" />
                            <h3 className="text-xl font-bold text-white">
                                Purpose of the IWAPM-Secured Configuration
                            </h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed text-center">
                            The IWAPM-secured configuration integrates complementary authentication-security
                            controls within the same experimental system so that their combined security and
                            operational effects can be evaluated against the baseline under equivalent
                            controlled conditions.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                                <FiLayers className="w-3 h-3" />
                                8 Protection Layers
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                                <FiCheckCircle className="w-3 h-3" />
                                Controlled Implementation
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                                <FiArrowRight className="w-3 h-3" />
                                Comparative Evaluation
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecureHome;