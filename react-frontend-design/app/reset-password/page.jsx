"use client"

import * as React from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LoginHero } from "@/app/login/components/login-hero"
import { Icons } from "@/components/icons"

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, {
      message: "Password must be at least 8 characters long.",
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

export default function ResetPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const [isLoading, setIsLoading] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  })

  async function onSubmit(data) {
    if (!token) {
      toast.error("Missing reset token.")
      return
    }

    const email = searchParams.get("email")
    if (!email) {
      toast.error("Missing email in reset link. Please try 'forgot password' again.")
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)

      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const userIndex = users.findIndex(u => u.email === email)

      if (userIndex === -1) {
        toast.error("User not found.")
        return
      }

      // Update password
      users[userIndex].password = data.password
      localStorage.setItem("users", JSON.stringify(users))

      toast.success("Password updated successfully! Redirecting to login...")
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    }, 2000)
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="flex-1 flex items-center justify-center px-4 py-12 bg-background">
        <div className="w-full max-w-md space-y-6">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Reset Password
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your new password below.
            </p>
          </div>

          <div className="grid gap-6">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-4">
                <div className="grid gap-1">
                  <Label className="sr-only" htmlFor="password">
                    New Password
                  </Label>
                  <Input
                    id="password"
                    placeholder="New Password"
                    type="password"
                    autoCapitalize="none"
                    disabled={isLoading}
                    {...register("password")}
                  />
                  {errors?.password && (
                    <p className="px-1 text-xs text-red-600">
                      {errors.password.message}
                    </p>
                  )}
                </div>
                <div className="grid gap-1">
                  <Label className="sr-only" htmlFor="confirmPassword">
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    placeholder="Confirm Password"
                    type="password"
                    autoCapitalize="none"
                    disabled={isLoading}
                    {...register("confirmPassword")}
                  />
                  {errors?.confirmPassword && (
                    <p className="px-1 text-xs text-red-600">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
                <Button disabled={isLoading}>
                  {isLoading && (
                    <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Reset Password
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <LoginHero />
    </div>
  )
}
