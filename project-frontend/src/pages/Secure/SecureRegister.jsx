import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import {
    FiUser,
    FiMail,
    FiLock,
    FiShield,
    FiCheckCircle,
    FiXCircle,
    FiArrowLeft,
    FiLoader,
    FiEye,
    FiEyeOff,
    FiDatabase,
    FiUserCheck,
    FiTrendingUp,
} from "react-icons/fi";
import { FaShieldAlt, FaUserShield } from "react-icons/fa";

const SecureRegister = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.post("/secure/register", formData);

            if (response.status === 200 || response.status === 201) {
                setSuccess(true);
                setFormData({ username: "", email: "", password: "" });

                setTimeout(() => {
                    navigate("/secure/login");
                }, 2000);
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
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
                <div className="max-w-4xl mx-auto">
                    <Link
                        to="/secure"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
                    >
                        <FiArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        <span>Back to Secure Dashboard</span>
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* LEFT: Form */}
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-green-500/20 rounded-2xl blur-xl opacity-50" />

                            <div className="relative bg-[#111118] rounded-2xl p-6 lg:p-8 border border-cyan-500/30">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <FaUserShield className="text-cyan-400 text-xl" />
                                            <h2 className="text-2xl font-bold text-white">
                                                Secure Registration
                                            </h2>
                                        </div>
                                        <div className="inline-flex items-center gap-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full px-3 py-1">
                                            <FiShield className="text-cyan-400 w-3 h-3" />
                                            <span className="text-xs font-medium text-cyan-300">
                                                Protected Environment
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {success && (
                                    <div className="mb-6 bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                                        <div className="flex items-start gap-3">
                                            <FiCheckCircle className="text-green-400 w-5 h-5 mt-0.5 shrink-0" />
                                            <div>
                                                <h4 className="text-green-400 font-medium">
                                                    Success!
                                                </h4>
                                                <p className="text-green-400/80 text-sm">
                                                    Secure User Registered Successfully
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {error && (
                                    <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                                        <div className="flex items-start gap-3">
                                            <FiXCircle className="text-red-400 w-5 h-5 mt-0.5 shrink-0" />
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

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="username"
                                            className="block text-sm font-medium text-gray-400 mb-1.5"
                                        >
                                            Username
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <FiUser className="text-gray-500 w-5 h-5" />
                                            </div>
                                            <input
                                                type="text"
                                                id="username"
                                                name="username"
                                                value={formData.username}
                                                onChange={handleChange}
                                                required
                                                className="w-full bg-black/40 border border-cyan-500/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                                placeholder="Enter username"
                                                disabled={loading || success}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-medium text-gray-400 mb-1.5"
                                        >
                                            Email
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <FiMail className="text-gray-500 w-5 h-5" />
                                            </div>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full bg-black/40 border border-cyan-500/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                                placeholder="Enter email"
                                                disabled={loading || success}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="password"
                                            className="block text-sm font-medium text-gray-400 mb-1.5"
                                        >
                                            Password
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <FiLock className="text-gray-500 w-5 h-5" />
                                            </div>
                                            <input
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                id="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                                className="w-full bg-black/40 border border-cyan-500/20 rounded-xl pl-10 pr-10 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                                placeholder="Enter password"
                                                disabled={loading || success}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword
                                                    )
                                                }
                                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-300 transition-colors"
                                                disabled={loading || success}
                                            >
                                                {showPassword ? (
                                                    <FiEyeOff className="w-5 h-5" />
                                                ) : (
                                                    <FiEye className="w-5 h-5" />
                                                )}
                                            </button>
                                        </div>
                                        <p className="mt-1 text-xs text-gray-500">
                                            Must be 8-128 chars with uppercase,
                                            lowercase, and a number.
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading || success}
                                        className="w-full bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-400 hover:to-green-400 text-white py-3.5 rounded-xl font-medium transition-all hover:scale-[1.02] shadow-lg shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <FiLoader className="w-5 h-5 animate-spin" />
                                                <span>Creating Account...</span>
                                            </>
                                        ) : success ? (
                                            <>
                                                <FiCheckCircle className="w-5 h-5" />
                                                <span>Account Created!</span>
                                            </>
                                        ) : (
                                            <>
                                                <FiShield className="w-5 h-5" />
                                                <span>Create Secure Account</span>
                                            </>
                                        )}
                                    </button>
                                </form>

                                <div className="mt-4 text-center">
                                    <p className="text-sm text-gray-400">
                                        Already have an account?{" "}
                                        <Link
                                            to="/secure/login"
                                            className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                                        >
                                            Login here
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Security Info — NO fake scores */}
                        <div className="space-y-4">
                            <div className="bg-[#111118] rounded-2xl p-6 border border-cyan-500/30">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                                        <FaShieldAlt className="text-cyan-400 text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">
                                            Security Features
                                        </h3>
                                        <p className="text-xs text-cyan-400">
                                            Implemented Controls
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-cyan-500/5 rounded-xl p-4 border border-cyan-500/20">
                                        <div className="flex items-start gap-3">
                                            <FiDatabase className="text-cyan-400 w-5 h-5 mt-0.5 shrink-0" />
                                            <div>
                                                <h4 className="text-cyan-300 font-medium text-sm">
                                                    ✅ Bcrypt Password Hashing
                                                </h4>
                                                <p className="text-gray-400 text-xs mt-1">
                                                    Passwords are hashed using
                                                    bcrypt (cost 12) with automatic
                                                    unique-salt generation.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-cyan-500/5 rounded-xl p-4 border border-cyan-500/20">
                                        <div className="flex items-start gap-3">
                                            <FiLock className="text-cyan-400 w-5 h-5 mt-0.5 shrink-0" />
                                            <div>
                                                <h4 className="text-cyan-300 font-medium text-sm">
                                                    ✅ Server-Side Validation
                                                </h4>
                                                <p className="text-gray-400 text-xs mt-1">
                                                    Email format, username length,
                                                    password policy, and required
                                                    fields are validated on the
                                                    server.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-cyan-500/5 rounded-xl p-4 border border-cyan-500/20">
                                        <div className="flex items-start gap-3">
                                            <FiUserCheck className="text-cyan-400 w-5 h-5 mt-0.5 shrink-0" />
                                            <div>
                                                <h4 className="text-cyan-300 font-medium text-sm">
                                                    ✅ Protected Credential Storage
                                                </h4>
                                                <p className="text-gray-400 text-xs mt-1">
                                                    Plaintext passwords are never
                                                    stored. Reversible encryption
                                                    is not used.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-cyan-500/5 rounded-xl p-4 border border-cyan-500/20">
                                        <div className="flex items-start gap-3">
                                            <FiTrendingUp className="text-cyan-400 w-5 h-5 mt-0.5 shrink-0" />
                                            <div>
                                                <h4 className="text-cyan-300 font-medium text-sm">
                                                    ✅ Registration Rate Limiting
                                                </h4>
                                                <p className="text-gray-400 text-xs mt-1">
                                                    Maximum 5 registration requests
                                                    per 15 minutes per IP.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ✅ Replaced fake score with verification status */}
                            <div className="bg-[#111118] rounded-2xl p-6 border border-amber-500/30">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                                        <FiTrendingUp className="text-amber-400 text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">
                                            Verification Status
                                        </h3>
                                        <p className="text-xs text-amber-400">
                                            Runtime Testing Stage
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-amber-500/5 rounded-xl p-4 border border-amber-500/20">
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            These security controls are{" "}
                                            <span className="text-amber-400 font-semibold">
                                                implemented in the codebase
                                            </span>
                                            . Formal runtime verification and
                                            comparative effectiveness
                                            evaluation against the baseline
                                            configuration are{" "}
                                            <span className="text-amber-400 font-semibold">
                                                pending
                                            </span>
                                            .
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 text-xs">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded-full">
                                            <FiLoader className="w-3 h-3" />
                                            Runtime Verification Pending
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 text-gray-300 border border-white/10 rounded-full">
                                            Experimental Results Pending
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#111118] rounded-2xl p-6 border border-gray-700/30">
                                <h4 className="text-white font-medium mb-3">
                                    🛡️ Security Overview
                                </h4>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    This registration system implements
                                    established security practices: bcrypt
                                    hashing, server-side validation, and
                                    generic error handling. Final effectiveness
                                    will be reported only after controlled
                                    experimental evaluation (Report §28).
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecureRegister;