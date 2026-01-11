import Link from "next/link"
import { Metadata } from "next"

import { UserAuthForm } from "./components/user-auth-form"
import { LoginHero } from "./components/login-hero"

export const metadata = {
  title: "Login",
  description: "Login to your account",
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="flex-1 flex items-center justify-center px-4 py-12 bg-background">
        <div className="w-full max-w-md space-y-6">
          <div className="flex flex-col space-y-2 text-center">
            <Link href="/" className="mx-auto flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-foreground rounded" />
              <span className="text-xl font-semibold">Brand</span>
            </Link>
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your email to sign in to your account
            </p>
          </div>
          <UserAuthForm />
          <p className="px-8 text-center text-sm text-muted-foreground">
            <Link
              href="/register"
              className="hover:text-brand underline underline-offset-4"
            >
              Don&apos;t have an account? Sign Up
            </Link>
          </p>
          <p className="px-8 text-center text-sm text-muted-foreground">
            <Link
              href="/forgot-password"
              className="hover:text-brand underline underline-offset-4"
            >
              Forgot password?
            </Link>
          </p>
        </div>
      </div>
      <LoginHero />
    </div>
  )
}
