import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { signup, signin } from "@/api"

// Available user roles
const ROLES = ["customer", "teller", "manager", "admin"]

/**
 * SignupForm Component
 * Handles user registration with email, password, name, and role
 * On successful signup, auto-logs in and navigates to dashboard
 */
export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
    const navigate = useNavigate()
    const [error, setError] = useState("")          // Error message display
    const [loading, setLoading] = useState(false)   // Loading state during request
    const [role, setRole] = useState("admin")       // Selected role (default: admin)

    /**
     * Handle form submission
     * - Validate password length
     * - Call signup API with all fields
     * - Auto-signin user after signup
     * - Store token and navigate to dashboard
     */
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        const form = new FormData(e.currentTarget)
        const email = form.get("email") as string
        const password = form.get("password") as string
        const name = form.get("name") as string

        // Validate password meets minimum requirements
        if (password.length < 8) {
            setError("Password must be at least 8 characters")
            setLoading(false)
            return
        }

        try {
            // Create new user account
            await signup(email, password, name, role)
            
            // Auto-login user after successful signup
            const { session } = await signin(email, password)
            
            // Store token and navigate to dashboard
            if (session?.access_token) {
                localStorage.setItem("auth_token", session.access_token)
                navigate("/dashboard")
            }
        } catch (err: any) {
            // Display error message from API or fallback message
            setError(err.response?.data?.error || "Signup failed")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card {...props}>
            <CardHeader>
                <CardTitle>Create Account</CardTitle>
                <CardDescription>Enter your details to create an account</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Error message display */}
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    
                    {/* Full name input field */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" name="name" required disabled={loading} />
                    </div>
                    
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
                    
                    {/* Role selection dropdown */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="role">Role</Label>
                        <Select value={role} onValueChange={setRole} disabled={loading}>
                            <SelectTrigger id="role">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {ROLES.map((r) => (
                                    <SelectItem key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    
                    {/* Submit button */}
                    <Button type="submit" disabled={loading}>
                        {loading ? "Creating..." : "Create Account"}
                    </Button>
                    
                    {/* Link to login page */}
                    <p className="text-sm text-center text-muted-foreground">
                        Already have an account? <Link to="/login" className="underline">Login</Link>
                    </p>
                </form>
            </CardContent>
        </Card>
    )
}
