import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    LogIn,
    AlertCircle
} from "lucide-react";
import toast from "react-hot-toast";

import { login } from "../services/auth.service.js";
import { setToken } from "../utils/auth.js";

function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const submissionInProgress = useRef(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (submissionInProgress.current) return;

        setErrorMessage("");

        if (!email.trim() || !password) {
            setErrorMessage("Please enter your email and password.");
            return;
        }

        submissionInProgress.current = true;
        setIsSubmitting(true);

        try {
            const response = await login({
                email: email.trim(),
                password
            });

            if (
                !response.success ||
                typeof response.data?.token !== "string" ||
                !response.data.token
            ) {
                throw new Error("Invalid login response");
            }

            setToken(response.data.token);

            toast.success("Login successful");

            navigate("/", { replace: true });
        } catch (error) {
            setErrorMessage(
                error.userMessage ||
                error.message ||
                "Unable to log in. Please try again."
            );
        } finally {
            submissionInProgress.current = false;
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">

            <div className="w-full max-w-md">

                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl font-bold text-white shadow-lg">
                        R
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        ResolveDesk
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        IT Incident Management System
                    </p>

                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                    <h2 className="text-2xl font-semibold text-slate-900">
                        Welcome back
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Sign in to your workspace
                    </p>

                    {errorMessage && (
                        <div
                            role="alert"
                            className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >
                            <AlertCircle
                                size={18}
                                className="shrink-0"
                            />

                            <span>{errorMessage}</span>
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 space-y-5"
                    >

                        <div>

                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Email address
                            </label>

                            <div className="relative">

                                <Mail
                                    size={18}
                                    className="absolute left-3 top-3.5 text-slate-400"
                                />

                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    placeholder="Enter your email"
                                    autoComplete="username"
                                    maxLength={254}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                                />

                            </div>

                        </div>

                        <div>

                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>

                            <div className="relative">

                                <LockKeyhole
                                    size={18}
                                    className="absolute left-3 top-3.5 text-slate-400"
                                />

                                <input
                                    id="password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    disabled={isSubmitting}
                                    className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-12 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                                />

                                <button
                                    type="button"
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-800"
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>

                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <LogIn size={18} />

                            {isSubmitting
                                ? "Signing in..."
                                : "Sign in"}
                        </button>

                    </form>

                    <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-4">

                        <p className="text-sm font-semibold text-blue-800">
                            Demo workspace
                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-blue-700">
                            Explore ResolveDesk using the demo
                            account. This workspace contains
                            sample incident data.
                        </p>

                    </div>

                </div>

                <p className="mt-6 text-center text-xs text-slate-500">
                    ResolveDesk · IT Support Workspace
                </p>

            </div>

        </div>
    );
}

export default LoginPage;