import { Link } from '@inertiajs/react';
import AppLogo from '@/components/app-logo';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-dvh flex-col items-center justify-center bg-[#09090B] p-6 text-white md:p-10">
            <div className="w-full max-w-md">
                <div className="flex flex-col gap-6 rounded-2xl border border-[#27272A] bg-[#111114] p-8">
                    <div className="flex flex-col items-center gap-4 text-center">
                        <Link
                            href={home()}
                            className="transition-colors hover:text-white"
                        >
                            <AppLogo />
                        </Link>

                        <div className="space-y-1.5">
                            <h1 className="text-2xl font-bold tracking-tight text-white">
                                {title}
                            </h1>
                            {description && (
                                <p className="text-sm text-zinc-400">
                                    {description}
                                </p>
                            )}
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
