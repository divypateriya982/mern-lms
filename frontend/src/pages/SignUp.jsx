const SignUp = () => {
    return (
        <div className="h-dvh w-full overflow-hidden bg-neutral-100 flex items-center justify-center px-4 py-3 sm:px-8 sm:py-4 md:px-12 lg:px-16">
            {/* Center Card: 2 Equal Parts */}
            <div className="w-full max-w-4xl max-h-full bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
                {/* Left Part: Sign Up Form */}
                <div className="order-2 md:order-1 flex flex-col px-5 py-3.5 sm:px-7 sm:py-5 md:px-9 md:py-6">
                    <div className="mb-2.5 md:mb-4 text-center">
                        <h1 className="text-xl sm:text-2xl font-semibold text-black tracking-tight leading-tight">
                            Let&apos;s get started
                        </h1>
                        <p className="text-xs sm:text-sm text-neutral-500">
                            Create your account
                        </p>
                    </div>

                    <form className="flex flex-col gap-2">
                        {/* Name Field (Required) */}
                        <div className="flex flex-col gap-0.5">
                            <label
                                htmlFor="name"
                                className="text-xs sm:text-sm font-medium text-neutral-800"
                            >
                                Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                className="w-full h-8 sm:h-9 px-3 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg outline-none placeholder:text-neutral-400 focus:border-black focus:ring-1 focus:ring-black transition-colors"
                            />
                            {/* Fixed height prevents layout shift when error toggles */}
                            <small className="block -mt-0.5 h-3 text-[11px] leading-4 text-red-500">
                                {/* Name is required */}
                            </small>
                        </div>

                        {/* Description Field (Optional) */}
                        <div className="flex flex-col gap-0.5 mb-3">
                            <label
                                htmlFor="description"
                                className="text-xs sm:text-sm font-medium text-neutral-800"
                            >
                                Description{" "}
                                <span className="text-xs font-normal text-neutral-400">
                                    (optional)
                                </span>
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                rows={2}
                                placeholder="Tell us about yourself"
                                className="w-full h-12 sm:h-16 px-3 py-1.5 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg outline-none resize-none placeholder:text-neutral-400 focus:border-black focus:ring-1 focus:ring-black transition-colors"
                            />
                        </div>

                        {/* Email Field (Required) */}
                        <div className="flex flex-col gap-0.5">
                            <label
                                htmlFor="email"
                                className="text-xs sm:text-sm font-medium text-neutral-800"
                            >
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                className="w-full h-8 sm:h-9 px-3 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg outline-none placeholder:text-neutral-400 focus:border-black focus:ring-1 focus:ring-black transition-colors"
                            />
                            {/* Fixed height prevents layout shift when error toggles */}
                            <small className="block -mt-0.5 h-3 text-[11px] leading-4 text-red-500">
                                {/* Email is required */}
                            </small>
                        </div>

                        {/* Password Field (Required) */}
                        <div className="flex flex-col gap-0.5">
                            <label
                                htmlFor="password"
                                className="text-xs sm:text-sm font-medium text-neutral-800"
                            >
                                Password <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                className="w-full h-8 sm:h-9 px-3 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg outline-none placeholder:text-neutral-400 focus:border-black focus:ring-1 focus:ring-black transition-colors"
                            />
                            {/* Fixed height prevents layout shift when error toggles */}
                            <small className="block -mt-0.5 h-3 text-[11px] leading-4 text-red-500">
                                {/* Password is required */}
                            </small>
                        </div>

                        {/* Role Field (Required: Student or Educator) */}
                        <div className="flex flex-col gap-0.5 pt-1">
                            <div className="relative grid grid-cols-2 gap-3">
                                <span
                                    aria-hidden="true"
                                    title="Required"
                                    className="pointer-events-none absolute -top-2 -right-2 text-sm font-medium leading-none text-red-500"
                                >
                                    *
                                </span>
                                <label className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="role"
                                        value="student"
                                        className="peer sr-only"
                                    />
                                    <span className="flex items-center justify-center h-8 sm:h-9 rounded-lg border border-neutral-300 text-sm font-medium text-neutral-700 transition-colors hover:border-black peer-checked:bg-black peer-checked:text-white peer-checked:border-black">
                                        Student
                                    </span>
                                </label>
                                <label className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="role"
                                        value="educator"
                                        className="peer sr-only"
                                    />
                                    <span className="flex items-center justify-center h-8 sm:h-9 rounded-lg border border-neutral-300 text-sm font-medium text-neutral-700 transition-colors hover:border-black peer-checked:bg-black peer-checked:text-white peer-checked:border-black">
                                        Educator
                                    </span>
                                </label>
                            </div>
                            {/* Fixed height prevents layout shift when error toggles */}
                            <small className="block -mt-0.5 h-3 text-[11px] leading-4 text-red-500">
                                {/* Please select a role */}
                            </small>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="mt-1 w-full h-9 sm:h-10 rounded-lg bg-black text-white text-sm font-medium tracking-wide hover:bg-neutral-800 transition-colors cursor-pointer"
                        >
                            Sign Up
                        </button>

                        {/* Navigate to Sign In (static UI only) */}
                        <p className="text-center text-xs sm:text-sm text-neutral-600">
                            Already have an account?{" "}
                            <span className="font-medium text-black underline underline-offset-4 cursor-pointer hover:text-neutral-700">
                                Sign In
                            </span>
                        </p>
                    </form>
                </div>

                {/* Right Part: Black Brand Panel */}
                <div className="order-1 md:order-2 bg-black text-white flex flex-row md:flex-col items-center justify-center gap-3 md:gap-4 px-5 py-3 md:p-10 text-center">
                    {/* Add your logo and project name here later */}
                    <div className="w-9 h-9 md:w-24 md:h-24 rounded-lg md:rounded-2xl border border-dashed border-neutral-600 flex items-center justify-center text-[10px] md:text-xs uppercase tracking-widest text-neutral-400">
                        Logo
                    </div>
                    <h2 className="text-lg md:text-3xl font-semibold tracking-wide text-white">
                        Project Name
                    </h2>
                </div>
            </div>
        </div>
    );
};

export default SignUp;