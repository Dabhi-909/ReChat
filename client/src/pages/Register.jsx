import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ReChatLogo from '../assets/images/ReChatLogo.png'

const getInitialTheme = () => {
    if (typeof window === 'undefined') return false
    const saved = window.localStorage.getItem('rechat-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function Register() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [darkMode, setDarkMode] = useState(getInitialTheme)

    useEffect(() => {
        const root = document.documentElement
        root.classList.toggle('dark', darkMode)
        window.localStorage.setItem('rechat-theme', darkMode ? 'dark' : 'light')
    }, [darkMode])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }
        setError('')
        // TODO: Connect register API
        console.log({ username, email, password, confirmPassword })
    }

    return (
        <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#f7f8fa] dark:bg-[#171B24] font-sans transition-colors duration-200">
            {/* Left panel */}
            <div className="w-full lg:w-[55%] min-h-screen flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-14 lg:py-10">
                {/* Header: Brand logo + theme toggle */}
                <div className="flex items-center justify-between">
                    <div className="h-[30px] w-[134px] overflow-hidden">
                        <img
                            src={ReChatLogo}
                            alt="Rechat logo"
                            className="-ml-[25px] -mt-[52px] h-auto w-[184px] max-w-none"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setDarkMode((prev) => !prev)}
                        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#e6e9ef] bg-white text-[#1e2330] shadow-xs transition hover:bg-[#f2f4f8] dark:border-[#3C434D] dark:bg-[#242A36] dark:text-[#eef0f5] dark:hover:bg-[#502D31]"
                    >
                        {darkMode ? (
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4 text-[#f09a96]"
                            >
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                            </svg>
                        ) : (
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                            >
                                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Create account card */}
                <div className="my-10 flex items-center justify-center">
                    <div className="w-full max-w-[490px] rounded-[20px] border border-[#e6e9ef] bg-white p-8 sm:p-10 shadow-[0_14px_40px_rgba(15,23,42,0.06)] transition-colors duration-200 dark:border-[#3C434D] dark:bg-[#242A36] dark:shadow-[0_16px_44px_rgba(0,0,0,0.35)]">
                        <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#d63631] dark:text-[#f09a96]">
                            Join Rechat
                        </p>
                        <h1 className="mt-2 text-[32px] font-extrabold leading-tight tracking-[-0.02em] text-[#1a1d26] dark:text-white">
                            Create your account
                        </h1>
                        <p className="mt-2 text-[14px] text-[#646c7a] dark:text-[#9aa3b2]">
                            Find your people, share ideas, and get help from Rechat AI.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                            <div>
                                <label
                                    htmlFor="username"
                                    className="mb-2 block text-[13px] font-semibold text-[#1e2330] dark:text-[#e5e9f0]"
                                >
                                    Username
                                </label>
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Username"
                                    className="h-11 w-full rounded-lg border border-[#dfe3ec] bg-[#f2f4f8] px-3.5 text-[14px] text-[#1a1d26] placeholder:text-[#7c8494] outline-none transition focus:border-[#d63631] focus:bg-white focus:ring-2 focus:ring-[#d63631]/15 dark:border-[#3C434D] dark:bg-[#141821] dark:text-[#f1f3f7] dark:placeholder:text-[#7c8596] dark:focus:border-[#DC3431] dark:focus:bg-[#141821] dark:focus:ring-[#DC3431]/25"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-[13px] font-semibold text-[#1e2330] dark:text-[#e5e9f0]"
                                >
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email"
                                    className="h-11 w-full rounded-lg border border-[#dfe3ec] bg-[#f2f4f8] px-3.5 text-[14px] text-[#1a1d26] placeholder:text-[#7c8494] outline-none transition focus:border-[#d63631] focus:bg-white focus:ring-2 focus:ring-[#d63631]/15 dark:border-[#3C434D] dark:bg-[#141821] dark:text-[#f1f3f7] dark:placeholder:text-[#7c8596] dark:focus:border-[#DC3431] dark:focus:bg-[#141821] dark:focus:ring-[#DC3431]/25"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-[13px] font-semibold text-[#1e2330] dark:text-[#e5e9f0]"
                                >
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    minLength={8}
                                    required
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value)
                                        if (error) setError('')
                                    }}
                                    placeholder="At least 8 characters"
                                    className="h-11 w-full rounded-lg border border-[#dfe3ec] bg-[#f2f4f8] px-3.5 text-[14px] text-[#1a1d26] placeholder:text-[#7c8494] outline-none transition focus:border-[#d63631] focus:bg-white focus:ring-2 focus:ring-[#d63631]/15 dark:border-[#3C434D] dark:bg-[#141821] dark:text-[#f1f3f7] dark:placeholder:text-[#7c8596] dark:focus:border-[#DC3431] dark:focus:bg-[#141821] dark:focus:ring-[#DC3431]/25"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="confirm-password"
                                    className="mb-2 block text-[13px] font-semibold text-[#1e2330] dark:text-[#e5e9f0]"
                                >
                                    Confirm password
                                </label>
                                <input
                                    id="confirm-password"
                                    name="confirm-password"
                                    type="password"
                                    minLength={8}
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value)
                                        if (error) setError('')
                                    }}
                                    placeholder="Re-enter your password"
                                    className="h-11 w-full rounded-lg border border-[#dfe3ec] bg-[#f2f4f8] px-3.5 text-[14px] text-[#1a1d26] placeholder:text-[#7c8494] outline-none transition focus:border-[#d63631] focus:bg-white focus:ring-2 focus:ring-[#d63631]/15 dark:border-[#3C434D] dark:bg-[#141821] dark:text-[#f1f3f7] dark:placeholder:text-[#7c8596] dark:focus:border-[#DC3431] dark:focus:bg-[#141821] dark:focus:ring-[#DC3431]/25"
                                />
                            </div>

                            {error && (
                                <p className="text-[13px] font-medium text-[#d63631] dark:text-[#f09a96]">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="h-11 w-full cursor-pointer rounded-lg bg-[#d63631] text-[14px] font-semibold text-white transition hover:bg-[#be2d28] active:bg-[#a92622] dark:bg-[#DC3431] dark:hover:bg-[#c82d2a] dark:active:bg-[#b32624]"
                            >
                                Create account
                            </button>

                            <p className="pt-1 text-[13px] font-semibold text-[#d63631] dark:text-[#f09a96]">
                                <Link to="/login" className="hover:underline">
                                    Already a member? Sign in
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-[12px] text-[#6b7280] dark:text-[#8b94a5]">
                    Rechat · Campus social network
                </p>
            </div>

            {/* Right panel */}
            <div className="hidden lg:flex lg:w-[45%] flex-col justify-center px-14 xl:px-20 bg-[#1f222d] bg-[radial-gradient(circle_at_92%_96%,rgba(155,45,48,0.42)_0%,rgba(155,45,48,0.14)_30%,transparent_62%),radial-gradient(circle_at_95%_8%,rgba(68,58,92,0.28)_0%,transparent_50%)] dark:bg-[#242A36] dark:bg-[radial-gradient(circle_at_92%_96%,rgba(220,52,49,0.22)_0%,rgba(80,45,49,0.28)_28%,transparent_62%),radial-gradient(circle_at_95%_8%,rgba(80,45,49,0.16)_0%,transparent_48%)] dark:border-l dark:border-[#3C434D] transition-colors duration-200">
                <div className="max-w-[460px]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e09693] dark:text-[#f09a96]">
                        The campus social network
                    </p>

                    <h2 className="mt-5 text-[42px] xl:text-[50px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                        Find your people.
                        <br />
                        Share what you&rsquo;re
                        <br />
                        building.
                    </h2>

                    <p className="mt-6 max-w-[420px] text-[15px] leading-relaxed text-[#c6cbd6] dark:text-[#a9b2c1]">
                        A space for campus conversations, community projects, and help from
                        Rechat AI.
                    </p>

                    <div className="mt-8 flex max-w-[440px] items-center gap-3 rounded-xl border border-[#3e4659] bg-[#2a3140]/90 px-4 py-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.2)] dark:border-[#6a3d42] dark:bg-[#502D31]">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-4 w-4 shrink-0 text-[#f29a94] dark:text-[#f4a5a1]"
                        >
                            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                        </svg>
                        <span className="text-[13.5px] font-semibold text-[#eef0f5] dark:text-[#f7f8fa]">
                            Rechat AI · Captions, bios, and app help
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register
