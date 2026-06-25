import { Bell, Search, User, LogOut } from "lucide-react";
import { Input } from "@/components/admin/ui/Input";
import { logoutAction } from "@/app/login/actions";

export function Header() {
  return (
    <header className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex h-full items-center justify-between px-6">
        <div className="flex flex-1 items-center space-x-4">
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-9 bg-gray-50 border-transparent focus-visible:bg-white"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--color-gold)] border-2 border-white" />
          </button>
          
          <form action={logoutAction}>
            <button 
              type="submit" 
              title="Logout"
              className="h-8 w-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden cursor-pointer hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-colors text-gray-500"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
