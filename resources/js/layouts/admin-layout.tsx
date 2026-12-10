import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    Calendar,
    Clapperboard,
    Compass,
    Film,
    Grid3X3,
    LayoutDashboard,
    LogOut,
    Menu,
    QrCode,
    Receipt,
    Settings,
    Tag,
    Users,
} from 'lucide-react';
import { type PropsWithChildren, useEffect, useState } from 'react';
import { Toaster, toast } from 'sonner';
import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import type { User } from '@/types';

interface PageProps {
    auth: {
        user: User;
    };
    flash: {
        success?: string | null;
        error?: string | null;
    };
    [key: string]: unknown;
}

export default function AdminLayout({ children }: PropsWithChildren) {
    const { auth, flash } = usePage<PageProps>().props;
    const currentUrl = usePage().url;
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
        if (flash.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const navItems = [
        {
            label: 'Dashboard',
            href: '/admin',
            icon: LayoutDashboard,
            exact: true,
        },
        { label: 'Katalog Film', href: '/admin/movies', icon: Film },
        { label: 'Bioskop', href: '/admin/cinemas', icon: Clapperboard },
        { label: 'Studio & Kursi', href: '/admin/studios', icon: Grid3X3 },
        { label: 'Jadwal Tayang', href: '/admin/showtimes', icon: Calendar },
        { label: 'Pemesanan', href: '/admin/bookings', icon: Receipt },
        { label: 'Pelanggan', href: '/admin/users', icon: Users },
        { label: 'Promo & Voucher', href: '/admin/vouchers', icon: Tag },
        { label: 'Scanner QR Tiket', href: '/admin/scanner', icon: QrCode },
        { label: 'Laporan & Export', href: '/admin/reports', icon: BarChart3 },
        { label: 'Pengaturan', href: '/admin/settings', icon: Settings },
    ];

    const isLinkActive = (item: (typeof navItems)[0]) => {
        if (item.exact) {
            return currentUrl === item.href;
        }
        return currentUrl.startsWith(item.href);
    };

    const renderNavList = (onNavigate?: () => void) => (
        <nav aria-label="Menu administrasi" className="space-y-1">
            {navItems.map((item) => {
                const active = isLinkActive(item);
                const Icon = item.icon;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        className={`relative flex h-9 items-center gap-3 rounded-lg px-3 text-xs font-medium transition-colors ${
                            active
                                ? 'border border-[#27272A] bg-[#18181B] text-white'
                                : 'text-[#A1A1AA] hover:bg-[#18181B]/70 hover:text-white'
                        }`}
                    >
                        {active && (
                            <span
                                className="absolute inset-y-2 left-0 w-0.5 rounded-r bg-[#E50914]"
                                aria-hidden="true"
                            />
                        )}
                        <Icon
                            className={`size-4 shrink-0 ${active ? 'text-[#E50914]' : 'text-[#71717A]'}`}
                            aria-hidden="true"
                        />
                        <span>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );

    return (
        <div className="flex min-h-dvh bg-[#09090B] text-[#FAFAFA]">
            <Toaster position="top-right" richColors theme="dark" />

            {/* Desktop Sidebar */}
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#27272A] bg-[#111114] md:flex">
                <div className="flex h-16 items-center border-b border-[#27272A] px-6">
                    <Link href="/admin">
                        <AppLogo />
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto px-3 py-5">
                    <div className="mb-2 px-3 text-xs font-medium text-[#71717A]">
                        Menu Administrasi
                    </div>
                    {renderNavList()}
                </div>

                {/* Footer User Info */}
                <div className="border-t border-[#27272A] p-3">
                    <div className="flex items-center gap-3 rounded-lg border border-[#27272A] bg-[#18181B] p-2.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#E50914] text-xs font-semibold text-white">
                            {auth.user.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-medium text-white">
                                {auth.user.name}
                            </div>
                            <div className="text-[11px] text-[#71717A]">
                                Administrator
                            </div>
                        </div>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            aria-label="Keluar dari akun admin"
                            className="flex size-8 shrink-0 items-center justify-center rounded-md text-[#71717A] transition-colors hover:bg-[#222226] hover:text-red-400"
                            title="Keluar"
                        >
                            <LogOut className="size-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-1 flex-col md:pl-64">
                {/* Topbar */}
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#27272A] bg-[#09090B]/95 px-4 backdrop-blur-md sm:px-6">
                    <div className="flex items-center gap-3">
                        <Sheet
                            open={mobileNavOpen}
                            onOpenChange={setMobileNavOpen}
                        >
                            <SheetTrigger asChild>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Buka menu administrasi"
                                    className="size-10 rounded-lg text-[#A1A1AA] hover:bg-[#18181B] hover:text-white md:hidden"
                                >
                                    <Menu className="size-5" aria-hidden="true" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent
                                side="left"
                                className="flex w-72 flex-col justify-between border-[#27272A] bg-[#111114] p-0 text-[#FAFAFA]"
                            >
                                <div>
                                    <SheetHeader className="border-b border-[#27272A] px-6 py-4 text-left">
                                        <SheetTitle>
                                            <AppLogo />
                                        </SheetTitle>
                                    </SheetHeader>
                                    <div className="px-3 py-4">
                                        {renderNavList(() =>
                                            setMobileNavOpen(false),
                                        )}
                                    </div>
                                </div>
                                <div className="border-t border-[#27272A] p-3">
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="flex h-10 w-full items-center gap-2.5 rounded-lg px-3 text-xs font-medium text-red-400 hover:bg-[#18181B]"
                                    >
                                        <LogOut
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        <span>Keluar</span>
                                    </Link>
                                </div>
                            </SheetContent>
                        </Sheet>

                        <span className="text-xs font-medium text-[#71717A]">
                            CinePass Backoffice
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/" target="_blank">
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-9 rounded-lg border-[#27272A] bg-[#18181B] text-xs text-zinc-300 hover:border-zinc-700 hover:bg-[#222226] hover:text-white"
                            >
                                <Compass
                                    className="mr-1.5 size-3.5 text-zinc-400"
                                    aria-hidden="true"
                                />
                                Situs Publik
                            </Button>
                        </Link>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 md:p-8">{children}</main>
            </div>
        </div>
    );
}
