import Link from "next/link";
import { LayoutDashboard, Settings, CreditCard, LogOut, Rocket } from "lucide-react";
import { Button } from "@/components/ui";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/billing", label: "Billing", icon: CreditCard },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="hidden md:flex w-64 flex-col border-r border-gray-200 bg-white p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-blue-600 mb-8">
          <Rocket className="h-5 w-5" />
          LaunchFast
        </Link>
        <nav className="flex-1 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
        <form action="/api/auth/signout" method="POST">
          <Button variant="ghost" className="w-full justify-start text-gray-500">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </form>
      </aside>
      <main className="flex-1 p-6 lg:p-10 overflow-auto">{children}</main>
    </div>
  );
}
