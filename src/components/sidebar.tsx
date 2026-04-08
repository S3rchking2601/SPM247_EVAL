'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  Building2,
  Calendar,
  ListChecks,
  BarChart3,
  LogOut,
  Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navigation = [
  { name: 'Evaluaciones', href: '/evaluaciones', icon: ClipboardCheck },
  { name: 'Empleados', href: '/empleados', icon: Users },
  { name: 'Departamentos', href: '/departamentos', icon: Building2 },
  { name: 'Períodos', href: '/periodos', icon: Calendar },
  { name: 'Criterios', href: '/criterios', icon: ListChecks },
  { name: 'Reportes', href: '/reportes', icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/me', { method: 'DELETE' });
    router.push('/login');
    router.refresh();
  };

  return (
    <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
      <div className="flex h-16 items-center justify-center border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-blue-500 flex items-center justify-center">
            <span className="text-xs font-bold">VPM</span>
          </div>
          <div>
            <h1 className="text-sm font-bold">SPM247</h1>
            <p className="text-xs text-slate-400">Evaluaciones</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-700 p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-slate-300 hover:bg-slate-800 hover:text-white"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
