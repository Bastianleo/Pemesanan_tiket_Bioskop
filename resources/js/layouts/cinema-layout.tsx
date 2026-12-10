import { Link, usePage } from '@inertiajs/react';
import {
    Heart,
    LayoutDashboard,
    LogOut,
    Menu,
    Shield,
    Ticket,
    User as UserIcon,
} from 'lucide-react';
import { type PropsWithChildren, useEffect, useState } from 'react';
import { Toaster, toast } from 'sonner';
import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
        user: User | null;
    };
    flash: {
        success?: string | null;
        error?: string | null;
    };
    [key: string]: unknown;
}

export default function CinemaLayout({ children }: PropsWithChildren) {
    const { auth, flash } = usePage<PageProps>().props;
    const currentUrl = usePage().url;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
        if (flash.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const navLinks = [
        { label: 'Beranda', href: '/', match: (url: string) => url === '/' },
        {
            label: 'Sedang Tayang',
            href: '/movies?status=now_showing',
            match: (url: string) => url.includes('status=now_showing'),
        },
        {
            label: 'Akan Datang',
            href: '/movies?status=upcoming',
            match: (url: string) => url.includes('status=upcoming'),
        },
        {
            label: 'Katalog Film',
            href: '/movies',
            match: (url: string) =>
                url === '/movies' ||
                (url.startsWith('/movies?') && !url.includes('status=')),
        },
    ];

    return (
        <div className="flex min-h-dvh flex-col overflow-x-clip bg-[#09090B] text-[#FAFAFA] selection:bg-[#E50914] selection:text-white">
            <Toaster position="top-right" richColors theme="dark" />

            {/* Navigation Header */}
            <header className="sticky top-0 z-50 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-md">
                <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-12">
                    {/* Left: Mobile Drawer Trigger + Brand Logo */}
                    <div className="flex shrink-0 items-center gap-3">
                        <Sheet
                            open={mobileMenuOpen}
                            onOpenChange={setMobileMenuOpen}
                        >
                            <SheetTrigger asChild>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Buka menu navigasi"
                                    className="size-10 rounded-lg text-[#A1A1AA] hover:bg-[#18181B] hover:text-white md:hidden"
                                >
                                    <Menu className="size-5" aria-hidden="true" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent
                                side="left"
                                className="w-72 border-[#27272A] bg-[#111114] p-0 text-[#FAFAFA]"
                            >
                                <SheetHeader className="border-b border-[#27272A] px-6 py-4 text-left">
                                    <SheetTitle>
                                        <AppLogo />
                                    </SheetTitle>
                                </SheetHeader>
                                <nav
                                    aria-label="Navigasi utama"
                                    className="flex flex-col gap-1 p-4"
                                >
                                    {navLinks.map((item) => {
                                        const active = item.match(currentUrl);
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() =>
                                                    setMobileMenuOpen(false)
                                                }
                                                className={`flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                                                    active
                                                        ? 'bg-[#222226] text-white'
                                                        : 'text-[#A1A1AA] hover:bg-[#18181B] hover:text-white'
                                                }`}
                                            >
                                                {item.label}
                                            </Link>
                                        );
                                    })}
                                </nav>
                            </SheetContent>
                        </Sheet>

                        <Link href="/" className="shrink-0">
                            <AppLogo />
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <nav
                        aria-label="Navigasi utama"
                        className="hidden items-center gap-7 text-sm font-medium md:flex"
                    >
                        {navLinks.map((item) => {
                            const active = item.match(currentUrl);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`transition-colors ${
                                        active
                                            ? 'text-white'
                                            : 'text-[#A1A1AA] hover:text-white'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Action Buttons */}
                    <div className="flex shrink-0 items-center gap-3">
                        {auth.user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button
                                        type="button"
                                        aria-label="Menu akun pengguna"
                                        className="flex h-10 items-center gap-2.5 rounded-lg border border-[#27272A] bg-[#18181B] px-2.5 pr-3 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-zinc-700 hover:bg-[#222226]"
                                    >
                                        <span className="flex size-6 items-center justify-center rounded bg-[#E50914] text-[11px] font-semibold text-white">
                                            {auth.user.name.charAt(0)}
                                        </span>
                                        <span className="max-w-[110px] truncate">
                                            {auth.user.name}
                                        </span>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="w-56 border-[#27272A] bg-[#18181B] text-white"
                                >
                                    <div className="px-3 py-2 text-xs">
                                        <div className="font-medium text-zinc-100">
                                            {auth.user.name}
                                        </div>
                                        <div className="truncate text-[#71717A]">
                                            {auth.user.email}
                                        </div>
                                    </div>
                                    <DropdownMenuSeparator className="bg-[#27272A]" />

                                    {auth.user.role === 'admin' && (
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/admin"
                                                className="flex cursor-pointer items-center gap-2 text-red-400"
                                            >
                                                <Shield
                                                    className="size-4"
                                                    aria-hidden="true"
                                                />
                                                <span>Admin Dashboard</span>
                                            </Link>
                                        </DropdownMenuItem>
                                    )}

                                    <DropdownMenuItem asChild>
                                        <Link
                                            href="/dashboard"
                                            className="flex cursor-pointer items-center gap-2 text-zinc-200"
                                        >
                                            <LayoutDashboard
                                                className="size-4 text-zinc-400"
                                                aria-hidden="true"
                                            />
                                            <span>Dashboard Akun</span>
                                        </Link>
                                    </DropdownMenuItem>

                                    <DropdownMenuItem asChild>
                                        <Link
                                            href="/my-tickets"
                                            className="flex cursor-pointer items-center gap-2 text-zinc-200"
                                        >
                                            <Ticket
                                                className="size-4 text-zinc-400"
                                                aria-hidden="true"
                                            />
                                            <span>Tiket Bioskop Saya</span>
                                        </Link>
                                    </DropdownMenuItem>

                                    <DropdownMenuItem asChild>
                                        <Link
                                            href="/favorites"
                                            className="flex cursor-pointer items-center gap-2 text-zinc-200"
                                        >
                                            <Heart
                                                className="size-4 text-zinc-400"
                                                aria-hidden="true"
                                            />
                                            <span>Film Favorit</span>
                                        </Link>
                                    </DropdownMenuItem>

                                    <DropdownMenuItem asChild>
                                        <Link
                                            href="/settings/profile"
                                            className="flex cursor-pointer items-center gap-2 text-zinc-200"
                                        >
                                            <UserIcon
                                                className="size-4 text-zinc-400"
                                                aria-hidden="true"
                                            />
                                            <span>Pengaturan Profil</span>
                                        </Link>
                                    </DropdownMenuItem>

                                    <DropdownMenuSeparator className="bg-[#27272A]" />
                                    <DropdownMenuItem asChild>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="flex w-full cursor-pointer items-center gap-2 text-red-400"
                                        >
                                            <LogOut
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                            <span>Keluar</span>
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link href="/login">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-9 px-3 text-xs font-medium text-[#A1A1AA] hover:text-white"
                                    >
                                        Masuk
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button
                                        size="sm"
                                        className="h-9 rounded-lg bg-[#E50914] px-4 text-xs font-medium text-white hover:bg-[#C10711]"
                                    >
                                        Daftar
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Minimalist Cinema Footer */}
            <footer className="border-t border-[#27272A] bg-[#09090B] text-[#71717A]">
                <div className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8 xl:px-12">
                    <div className="grid gap-8 md:grid-cols-4">
                        <div className="space-y-3">
                            <AppLogo />
                            <p className="text-xs leading-relaxed text-[#A1A1AA]">
                                Pemesanan tiket bioskop online dengan pemilihan
                                kursi studio interaktif dan e-ticket QR terintegrasi.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-[#FAFAFA]">
                                Film dan Bioskop
                            </h4>
                            <ul className="mt-4 space-y-2.5 text-xs">
                                <li>
                                    <Link
                                        href="/movies?status=now_showing"
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        Sedang Tayang
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/movies?status=upcoming"
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        Segera Tayang
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/movies"
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        Semua Film
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/#lokasi-bioskop"
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        Lokasi Bioskop
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-[#FAFAFA]">
                                Akun Pelanggan
                            </h4>
                            <ul className="mt-4 space-y-2.5 text-xs">
                                <li>
                                    <Link
                                        href={auth.user ? '/my-tickets' : '/login'}
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        Tiket Bioskop Saya
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={auth.user ? '/favorites' : '/login'}
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        Film Favorit
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={auth.user ? '/dashboard' : '/login'}
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        Riwayat Pemesanan
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={
                                            auth.user
                                                ? '/settings/profile'
                                                : '/register'
                                        }
                                        className="text-[#A1A1AA] transition-colors hover:text-white"
                                    >
                                        {auth.user
                                            ? 'Pengaturan Profil'
                                            : 'Buat Akun Baru'}
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-[#FAFAFA]">
                                Metode Pembayaran
                            </h4>
                            <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA]">
                                Mendukung QRIS, BCA Virtual Account, Mandiri,
                                BNI, BRI, dan E-Wallet.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] tabular-nums">
                                <span className="rounded border border-[#27272A] bg-[#18181B] px-2 py-0.5 text-zinc-300">
                                    QRIS
                                </span>
                                <span className="rounded border border-[#27272A] bg-[#18181B] px-2 py-0.5 text-zinc-300">
                                    BCA VA
                                </span>
                                <span className="rounded border border-[#27272A] bg-[#18181B] px-2 py-0.5 text-zinc-300">
                                    Mandiri
                                </span>
                                <span className="rounded border border-[#27272A] bg-[#18181B] px-2 py-0.5 text-zinc-300">
                                    GoPay
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 border-t border-[#27272A] pt-6 text-center text-xs text-[#71717A]">
                        © {new Date().getFullYear()} CinePass Cinema. Seluruh hak
                        cipta dilindungi.
                    </div>
                </div>
            </footer>
        </div>
    );
}
