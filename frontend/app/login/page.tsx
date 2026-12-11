import Link from 'next/link';
import { LoginForm } from '@/components/auth/LoginForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#f7faf4] px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card className="border-black/10 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
          <CardHeader>
            <CardTitle className="text-center text-3xl font-black">
              Welcome Back
            </CardTitle>
            <p className="text-center text-black mt-2">
              Sign in to your Urban Farm account
            </p>
          </CardHeader>
          <CardContent>
            <LoginForm />
            <div className="mt-6 text-center">
              <p className="text-sm text-black">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="font-black text-[#1f7a4d] hover:text-[#17613d]">
                  Sign up
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
