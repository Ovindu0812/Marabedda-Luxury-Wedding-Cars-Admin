import { loginAction } from "./actions";
import { Button } from "@/components/admin/ui/Button";
import { Input } from "@/components/admin/ui/Input";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 bg-[url('https://images.unsplash.com/photo-1533558701576-23c65e0272fb?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      
      <div className="relative z-10 w-full max-w-md px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up">
          <div className="p-8">
            <div className="text-center mb-8">
              <h1 className="font-serif text-2xl font-bold text-gray-900">
                Marabedda <span className="text-[var(--color-gold)]">Admin</span>
              </h1>
              <p className="text-gray-500 text-sm mt-2">Sign in to your account</p>
            </div>
            
            <form action={loginAction} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email</label>
                <Input 
                  type="email" 
                  name="email" 
                  defaultValue="admin@marabedda.com" 
                  required 
                  className="bg-gray-50 border-gray-200"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Password</label>
                <Input 
                  type="password" 
                  name="password" 
                  defaultValue="password123" 
                  required 
                  className="bg-gray-50 border-gray-200"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-[var(--color-gold)] focus:ring-[var(--color-gold-light)]" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-[var(--color-gold)] hover:underline">Forgot password?</a>
              </div>
              
              <Button type="submit" className="w-full h-11 text-base">
                Sign In
              </Button>
            </form>
          </div>
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              Mock login for development. Just click Sign In.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
