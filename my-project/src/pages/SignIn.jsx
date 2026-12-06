import { Link, Outlet, NavLink } from "react-router";
import { HomePage } from "./HomePage";

export function SignIn() {
  return (
    <>
      <HomePage />

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
        <section className="group relative flex min-h-[80lvh] w-100 max-w-full flex-col gap-4 rounded-xl bg-white px-6 py-9 shadow-xl">
          {/* The switch */}
          <input type="checkbox" id="auth-toggle" className="hidden" />

          <Link
            to="/"
            aria-label="Close"
            className="absolute right-2 top-2 rounded-[3px] px-2 py-1 text-sm text-gray-500/50 hover:bg-gray-300"
          >
            X
          </Link>

          {/* Heading */}
          <div className="text-center font-medium text-gray-900">
            <h3>Welcome to QuickCart Ecommerce</h3>
            <p className="text-sm text-gray-500/70 group-has-[#auth-toggle:checked]:hidden">
              Welcome back! Please sign in to continue
            </p>
            <p className="hidden text-sm text-gray-500/70 group-has-[#auth-toggle:checked]:block">
              Kindly create a new account
            </p>
          </div>

          <button className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-4 text-sm font-medium text-black shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="w-5 h-5"
              aria-label="Google"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
              />
            </svg>
            Continue with Google
          </button>

          <span className="text-center">or</span>

          <form className="flex flex-col gap-4">
            {/* Name: only on sign up */}
            <div className="hidden flex-col gap-2 group-has-[#auth-toggle:checked]:flex">
              <label className="text-sm font-medium text-gray-900">Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full rounded-[5px] border border-gray-300 px-3 py-1 text-sm text-gray-900"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-900">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-[5px] border border-gray-300 px-3 py-1 text-sm text-gray-900"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-900">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-[5px] border border-gray-300 px-3 py-1 text-sm text-gray-900"
              />
            </div>

            <button
              type="submit"
              className="h-9 rounded-md bg-gray-900 px-4 text-sm font-medium text-white group-has-[#auth-toggle:checked]:hidden"
            >
              Sign In
            </button>
            <button
              type="submit"
              className="hidden h-9 rounded-md bg-gray-900 px-4 text-sm font-medium text-white group-has-[#auth-toggle:checked]:block"
            >
              Create Account
            </button>
          </form>

          {/* Switch links */}
          <span className="text-center text-sm text-gray-900 group-has-[#auth-toggle:checked]:hidden">
            Don't have an account?{" "}
            <label
              htmlFor="auth-toggle"
              className="cursor-pointer p-2 font-medium hover:underline"
            >
              Sign up
            </label>
          </span>
          <span className="hidden text-center text-sm text-gray-900 group-has-[#auth-toggle:checked]:block">
            Already have an account?{" "}
            <label
              htmlFor="auth-toggle"
              className="cursor-pointer p-2 font-medium hover:underline"
            >
              Sign in
            </label>
          </span>
        </section>
      </div>
    </>
  );
}
