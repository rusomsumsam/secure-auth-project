import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import {
    FiLock,
    FiEye,
    FiEyeOff,
    FiArrowLeft,
    FiLoader,
    FiCheckCircle,
    FiXCircle,
    FiShield,
    FiAlertCircle,
} from "react-icons/fi";
import { FaShieldAlt } from "react-icons/fa";

const SecureResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (!token) {
            setError("Invalid reset link");
        }
    }, [token]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                `/secure/reset-password/${token}`,
                { password }
            );

            if (response.status === 200) {
                setSuccess(true);
                setTimeout(() => navigate("/secure/login"), 2500);
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Invalid or expired reset token"
            );
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-[#0a0a0f] text-gray-100 flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-[#111118] rounded-2xl p-8 border border-green-500/30 text-center">
                    <div className="w-16 h-16 mx-auto bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                        <FiCheckCircle className="text-green-400 w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                        Password Reset Successful
                    </h2>
                    <p className="text-gray-400 mb-6">
                        All existing sessions have been invalidated. Please log
                        in again with your new password.
                    </p>
                    <p className="text-sm text-cyan-400 animate-pulse">
                        Redirecting to login...
                    </p>
                </div>
            </div>
        );
    }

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
                                        Reset Password
                                    </h2>
                                    <p className="text-xs text-cyan-400">
                                        Single-use Secure Reset
                                    </p>
                                </div>
                            </div>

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

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-medium text-gray-400 mb-1.5"
                                    >
                                        New Password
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
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }
                                            required
                                            className="w-full bg-black/40 border border-cyan-500/20 rounded-xl pl-10 pr-10 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                            placeholder="Enter new password"
                                            disabled={loading}
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-300 transition-colors"
                                            disabled={loading}
                                        >
                                            {showPassword ? (
                                                <FiEyeOff className="w-5 h-5" />
                                            ) : (
                                                <FiEye className="w-5 h-5" />
                                            )}
                                        </button>
                                    </div>
                                    <p className="mt-1 text-xs text-gray-500">
                                        8-128 characters with uppercase, lowercase,
                                        and a number.
                                    </p>
                                </div>

                                <div>
                                    <label
                                        htmlFor="confirmPassword"
                                        className="block text-sm font-medium text-gray-400 mb-1.5"
                                    >
                                        Confirm New Password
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
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            value={confirmPassword}
                                            onChange={(e) =>
                                                setConfirmPassword(
                                                    e.target.value
                                                )
                                            }
                                            required
                                            className="w-full bg-black/40 border border-cyan-500/20 rounded-xl pl-10 pr-10 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                            placeholder="Confirm new password"
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white py-3.5 rounded-xl font-medium transition-all hover:scale-[1.02] shadow-lg shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <FiLoader className="w-5 h-5 animate-spin" />
                                            <span>Resetting...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FiShield className="w-5 h-5" />
                                            <span>Reset Password</span>
                                        </>
                                    )}
                                </button>
                            </form>

                            <div className="mt-6 pt-4 border-t border-white/5">
                                <div className="flex items-start gap-2 text-xs text-gray-500">
                                    <FiShield className="w-3.5 h-3.5 mt-0.5 shrink-0 text-cyan-400" />
                                    <p>
                                        This reset token can be used only once.
                                        After successful reset, all existing
                                        sessions are invalidated.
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

export default SecureResetPassword;