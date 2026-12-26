import { Link } from 'react-router-dom';
import {
    FiAlertTriangle,
    FiShieldOff,
    FiLock,
    FiUnlock,
    FiArrowRight,
    FiAlertCircle,
    FiClock,
    FiUserX,
    FiDatabase,
    FiCode,
    FiHome
} from 'react-icons/fi';
import { FaSkull } from 'react-icons/fa';

const InsecureHome = () => {
    return (
        <div className="min-h-screen bg-[#0a0a0f] text-gray-100 selection:bg-red-500 selection:text-white">
            {/* Animated Background Grid */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-900/5 to-transparent" />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
                >
                    <FiHome className="w-4 h-4" />
                    <span>Back to Home</span>
                </Link>

                {/* Hero Section */}
                <div className="relative mb-16 lg:mb-24">
                    <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-red-600/20 blur-3xl opacity-30" />

                    <div className="relative text-center max-w-4xl mx-auto">
                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-1.5 mb-6">
                            <FiAlertCircle className="text-red-400 w-4 h-4" />
                            <span className="text-sm font-medium text-red-300">Controlled Baseline Environment</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                            <span className="text-white">Baseline</span>{' '}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-red-600">
                                Authentication Configuration
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed">
                            A functionally comparable web-authentication configuration containing selected
                            weaknesses required for controlled experimental evaluation against the
                            IWAPM-secured configuration.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/insecure/register"
                                className="group inline-flex items-center gap-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white px-8 py-3.5 rounded-xl font-medium transition-all hover:scale-105 shadow-lg shadow-red-500/25"
                            >
                                <FiUserX className="w-5 h-5" />
                                <span>Register Account</span>
                                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                to="/insecure/login"
                                className="group inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-3.5 rounded-xl font-medium transition-all hover:scale-105"
                            >
                                <FiLock className="w-5 h-5 text-red-400" />
                                <span>Login</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Baseline Configuration Status */}
                <div className="mb-16">
                    <div className="bg-[#111118] rounded-2xl p-6 lg:p-8 border border-red-500/20 max-w-4xl mx-auto">
                        <h3 className="text-lg font-semibold text-white mb-6">Baseline Configuration Status</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                            <div className="flex items-center justify-between border-b border-white/5 pb-3">
                                <span className="text-gray-400 text-sm">Configuration</span>
                                <span className="text-white font-medium text-sm">Baseline Authentication</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-white/5 pb-3">
                                <span className="text-gray-400 text-sm">Purpose</span>
                                <span className="text-white font-medium text-sm">Controlled Experimental Comparison</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-white/5 pb-3">
                                <span className="text-gray-400 text-sm">Environment</span>
                                <span className="text-white font-medium text-sm">Isolated and Authorised</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-white/5 pb-3">
                                <span className="text-gray-400 text-sm">Data</span>
                                <span className="text-white font-medium text-sm">Synthetic Test Data</span>
                            </div>
                            <div className="flex items-center justify-between sm:col-span-2 pt-1">
                                <span className="text-gray-400 text-sm">Experimental Status</span>
                                <span className="inline-block text-xs font-medium text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-full px-2.5 py-0.5">
                                    Not Yet Formally Evaluated
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Selected Baseline Conditions */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                            Selected Baseline Conditions
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            The baseline configuration intentionally preserves selected authentication-security
                            weaknesses required for controlled comparison with the IWAPM-secured configuration.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                        {/* Condition 1 */}
                        <div className="group bg-[#111118] rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all hover:shadow-lg hover:shadow-red-500/10">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                                    <FiDatabase className="text-red-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Plaintext Password Storage</h4>
                                    <p className="text-sm text-gray-400">
                                        The current baseline stores submitted passwords without adaptive password
                                        hashing, providing the credential-storage comparison condition for the experiment.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Condition 2 */}
                        <div className="group bg-[#111118] rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all hover:shadow-lg hover:shadow-red-500/10">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                                    <FiCode className="text-red-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Limited Server-Side Input Protection</h4>
                                    <p className="text-sm text-gray-400">
                                        The baseline provides limited authoritative server-side validation and will
                                        be assessed against the defined secured input-protection requirements.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Condition 3 */}
                        <div className="group bg-[#111118] rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all hover:shadow-lg hover:shadow-red-500/10">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                                    <FiClock className="text-red-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">No Effective Login Rate Limiting</h4>
                                    <p className="text-sm text-gray-400">
                                        The baseline login route does not apply the secure login rate-limiting
                                        control used by the IWAPM-secured configuration, providing the
                                        rate-limiting comparison condition.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Condition 4 */}
                        <div className="group bg-[#111118] rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all hover:shadow-lg hover:shadow-red-500/10">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                                    <FiUnlock className="text-red-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">No Account Restriction Mechanism</h4>
                                    <p className="text-sm text-gray-400">
                                        The baseline authentication flow does not maintain the failed-attempt
                                        restriction state used in the secured configuration.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Condition 5 */}
                        <div className="group bg-[#111118] rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all hover:shadow-lg hover:shadow-red-500/10">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                                    <FiShieldOff className="text-red-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Limited Security Monitoring</h4>
                                    <p className="text-sm text-gray-400">
                                        The baseline currently provides limited structured authentication-security
                                        event monitoring for experimental evidence.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Controlled Research Environment Warning */}
                <div className="bg-[#111118] border border-red-500/30 rounded-2xl p-8 mb-16">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center shrink-0">
                            <FaSkull className="text-red-400 text-2xl" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Controlled Research Environment</h3>
                            <p className="text-gray-400 leading-relaxed">
                                This baseline configuration is intended exclusively for authorised academic
                                experimentation. It contains intentional experimental weaknesses and must be
                                used only within the isolated research environment using synthetic accounts,
                                synthetic credentials, and synthetic application data.
                            </p>
                            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                <span className="flex items-center gap-1.5">
                                    <FiAlertCircle className="text-red-400 w-4 h-4" />
                                    Authorised Research Only
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <FiShieldOff className="text-red-400 w-4 h-4" />
                                    Synthetic Data Only
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <FiLock className="text-red-400 w-4 h-4" />
                                    Non-Production Baseline
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Purpose of the Baseline */}
                <div className="text-center">
                    <div className="inline-block bg-gradient-to-r from-red-500/10 to-red-600/10 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20 max-w-2xl">
                        <FiAlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">
                            Purpose of the Baseline
                        </h3>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                            The baseline provides the controlled reference configuration against which the
                            implementation and experimental behaviour of the IWAPM-secured configuration
                            will be compared.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-red-300 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1">
                                <FiDatabase className="w-3 h-3" />
                                Same Core Functions
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-red-300 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1">
                                <FiAlertTriangle className="w-3 h-3" />
                                Selected Weaknesses
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-medium text-red-300 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1">
                                <FiArrowRight className="w-3 h-3" />
                                Controlled Comparison
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InsecureHome;