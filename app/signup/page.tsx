import { signup } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 font-sans">
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm">
                <div className="text-center mb-8">
                    <h1 className="font-serif text-3xl font-bold text-brand-neutral mb-2">Create Account</h1>
                    <p className="text-muted-foreground">Start your fast rental journey</p>
                </div>

                <form action={async (formData) => {
                    "use server"
                    await signup(formData)
                }} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="first">First Name</Label>
                            <Input id="first" name="first_name" placeholder="Jane" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="last">Last Name</Label>
                            <Input id="last" name="last_name" placeholder="Doe" required />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="name@example.com" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" required />
                    </div>

                    <Button type="submit" className="w-full bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold h-10 mt-4">
                        Create Account
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-muted-foreground">
                    Already have an account? <Link href="/login" className="text-brand-primary font-semibold hover:underline">Sign in</Link>
                </div>
            </div>
        </div>
    );
}
