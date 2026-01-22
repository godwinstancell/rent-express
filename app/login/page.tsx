import { login } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 font-sans">
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm">
                <div className="text-center mb-8">
                    <h1 className="font-serif text-3xl font-bold text-brand-neutral mb-2">Welcome Back</h1>
                    <p className="text-muted-foreground">Sign in to manage your application</p>
                </div>

                <form action={async (formData) => {
                    "use server"
                    await login(formData)
                }} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="name@example.com" required />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <Label htmlFor="password">Password</Label>
                            <Link href="#" className="text-xs text-brand-primary hover:underline">Forgot password?</Link>
                        </div>
                        <Input id="password" name="password" type="password" required />
                    </div>

                    <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold h-10 mt-4">
                        Sign In
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-muted-foreground">
                    Don't have an account? <Link href="/signup" className="text-brand-primary font-semibold hover:underline">Sign up</Link>
                </div>
            </div>
        </div>
    );
}
