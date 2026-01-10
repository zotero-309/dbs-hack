import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { signin } from "@/apiex"

/**
 * LoginForm Component
 * Handles user login with email and password
 * On successful login, stores auth token and navigates to dashboard
 */
export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
    const navigate = useNavigate()
    const [error, setError] = useState("")          // Error message display
    const [loading, setLoading] = useState(false)   // Loading state during request

    /**
     * Handle form submission
     * - Extract email and password from form
     * - Call signin API
     * - Store token in localStorage
     * - Navigate to dashboard on success
     */
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        const form = new FormData(e.currentTarget)
        const email = form.get("email") as string
        const password = form.get("password") as string

        try {
            // Call signin API with credentials
            const { session } = await signin(email, password)
            
            // Store token and navigate on success
            if (session?.access_token) {
                localStorage.setItem("auth_token", session.access_token)
                navigate("/dashboard")
            }
        } catch (err: any) {
            // Display error message from API or fallback message
            setError(err.response?.data?.error || "Login failed")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>Login</CardTitle>
                    <CardDescription>Enter your credentials to access your account</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {/* Error message display */}
                        {error && <p className="text-sm text-red-500">{error}</p>}
                        
                        {/* Email input field */}
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" required disabled={loading} />
                        </div>
                        
                        {/* Password input field */}
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" name="password" type="password" required disabled={loading} />
                        </div>
                        
                        {/* Submit button */}
                        <Button type="submit" disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </Button>
                        
                        {/* Link to signup page */}
                        <p className="text-sm text-center text-muted-foreground">
                            Don't have an account? <Link to="/signup" className="underline">Sign up</Link>
                        </p>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
