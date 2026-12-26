import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import {
    FiMail,
    FiArrowLeft,
    FiLoader,
    FiCheckCircle,
    FiAlertCircle,
    FiShield,
} from "react-icons/fi";
import { FaShieldAlt } from "react-icons/fa";

const SecureForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [debugToken, setDebugToken] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");
        setDebugToken(null);

        try {
            const response = await api.post("/secure/forgot-password", {
                email,
            });

            // ⚠️ Generic response — same whether account exists or not
            setMessage(
                response.data?.message ||
                "If an account exists, a reset link has been sent."
            );

            // Dev-only debug token
            if (response.data?.debugResetToken) {
                setDebugToken(response.data.debugResetToken);
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "If an account exists, a reset link has been sent."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-gray-100 selection:bg-cyan-500 selection:text-white">
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent" />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <div className="max-w-md mx-auto">
                    <Link
                        to="/secure/login"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
                    >
                        <FiArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        <span>Back to Secure Login</span>
                    </Link>

                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-50" />

                        <div className="relative bg-[#111118] rounded-2xl p-6 lg:p-8 border border-cyan-500/30">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                                    <FaShieldAlt className="text-cyan-400 text-xl" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">
                                        Forgot Password
                                    </h2>
                                    <p className="text-xs text-cyan-400">
                                        Generic Recovery Request
                                    </p>
                                </div>
                            </div>

                            {message && (
                                <div className="mb-6 bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                                    <div className="flex items-start gap-3">
                                        <FiCheckCircle className="text-green-400 w-5 h-5 mt-0.5 shrink-0" />
                                        <div>
                                            <h4 className="text-green-400 font-medium">
                                                Request Submitted
                                            </h4>
                                            <p className="text-green-400/80 text-sm mt-1">
                                                {message}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                                    <div className="flex items-start gap-3">
                                        <FiAlertCircle className="text-red-400 w-5 h-5 mt-0.5 shrink-0" />
                                        <div>
                                            <h4 className="text-red-400 font-medium">
                                                Error
                                            </h4>
                                            <p className="text-red-400/80 text-sm">
                                                {error}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {debugToken && (
                                <div className="mb-6 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
                                    <div className="flex items-start gap-3">
                                        <FiAlertCircle className="text-amber-400 w-5 h-5 mt-0.5 shrink-0" />
                                        <div className="min-w-0">
                                            <h4 className="text-amber-400 font-medium">
                                                Development Token
                                            </h4>
                                            <p className="text-amber-400/80 text-xs mt-1">
                                                This token is returned only in
                                                development mode for testing.
                                                In production, it would be sent
                                                via email.
                                            </p>
                                            <div className="mt-2 p-2 bg-black/40 rounded border border-amber-500/20">
                                                <code className="text-xs text-amber-300 break-all">
                                                    {debugToken}
                                                </code>
                                            </div>
                                            <Link
                                                to={`/secure/reset-password/${debugToken}`}
                                                className="inline-flex items-center gap-2 mt-3 text-xs font-medium text-amber-300 hover:text-amber-200 underline"
                                            >
                                                → Open reset page
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-gray-400 mb-1.5"
                                    >
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <FiMail className="text-gray-500 w-5 h-5" />
                                        </div>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            required
                                            className="w-full bg-black/40 border border-cyan-500/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                            placeholder="Enter your email"
                                            disabled={loading}
                                        />
                                    </div>
                                    <p className="mt-1 text-xs text-gray-500">
                                        For privacy, the same response is
                                        returned whether the account exists or
                                        not.
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white py-3.5 rounded-xl font-medium transition-all hover:scale-[1.02] shadow-lg shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <FiLoader className="w-5 h-5 animate-spin" />
                                            <span>Sending request...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FiShield className="w-5 h-5" />
                                            <span>Request Reset Link</span>
                                        </>
                                    )}
                                </button>
                            </form>

                            <div className="mt-6 pt-4 border-t border-white/5">
                                <div className="flex items-start gap-2 text-xs text-gray-500">
                                    <FiShield className="w-3.5 h-3.5 mt-0.5 shrink-0 text-cyan-400" />
                                    <p>
                                        Reset tokens are cryptographically
                                        random, expire after 15 minutes, and
                                        can be used only once.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecureForgotPassword;