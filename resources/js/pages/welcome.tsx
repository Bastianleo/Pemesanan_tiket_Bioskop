import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, Copy, MapPin } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import HeroSlider from '@/components/cinema/hero-slider';
import MovieCard from '@/components/cinema/movie-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CinemaLayout from '@/layouts/cinema-layout';
import type { Cinema, Genre, Movie, Voucher } from '@/types';

interface Props {
    heroMovies: Movie[];
    nowShowing: Movie[];
    upcoming: Movie[];
    promos: Voucher[];
    cinemas: (Cinema & { studios_count: number })[];
    genres: Genre[];
}

export default function Welcome({
    heroMovies,
    nowShowing,
    upcoming,
    promos,
    cinemas,
    genres,
}: Props) {
    const [copiedCode, setCopiedCode] = useState<string | null>(null);

    const handleCopyVoucher = (code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        toast.success(`Kode voucher ${code} disalin ke clipboard.`);
        setTimeout(() => setCopiedCode(null), 2500);
    };

    return (
        <CinemaLayout>
            <Head title="CinePass Cinema - Pemesanan Tiket Bioskop Modern" />

            {/* Hero Blockbuster Slider */}
            <HeroSlider movies={heroMovies} />

            <div className="mx-auto w-full max-w-[1600px] space-y-16 px-4 py-12 sm:px-6 lg:px-8 xl:px-12">
                {/* Genre Quick Filter Bar */}
                <div className="flex scrollbar-none items-center gap-2 overflow-x-auto pb-2">
                    <span className="mr-1 flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#71717A]">
                        Genre:
                    </span>
                    <Link href="/movies">
                        <span className="cursor-pointer rounded-lg bg-[#E50914] px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-700">
                            Semua Film
                        </span>
                    </Link>
                    {genres.map((g) => (
                        <Link key={g.id} href={`/movies?genre=${g.slug}`}>
                            <span className="inline-block shrink-0 cursor-pointer rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-1 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-zinc-700 hover:text-white">
                                {g.name}
                            </span>
                        </Link>
                    ))}
                </div>

                {/* Section: Sedang Tayang (Now Showing) */}
                <section className="space-y-6">
                    <div className="flex flex-col gap-1 border-b border-[#27272A] pb-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
                                Sedang Tayang di Bioskop
                            </h2>
                            <p className="mt-0.5 text-xs text-[#A1A1AA] sm:text-sm">
                                Pilih jadwal tayang dan pesan kursi bioskop Anda
                                sekarang.
                            </p>
                        </div>

                        <Link href="/movies?status=now_showing">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 p-0 text-xs text-[#A1A1AA] hover:bg-transparent hover:text-white"
                            >
                                Lihat Semua ({nowShowing.length})
                                <ArrowRight className="ml-1.5 size-3.5" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {nowShowing.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>

                {/* Section: Promo & Voucher */}
                {promos.length > 0 && (
                    <section className="space-y-6 rounded-2xl border border-[#27272A] bg-[#111114] p-6 sm:p-8">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-[#FAFAFA] sm:text-xl">
                                    Promo dan Voucher Bioskop
                                </h2>
                                <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                                    Salin kode promo dan gunakan saat checkout
                                    untuk potongan harga tiket.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            {promos.map((p) => (
                                <Card
                                    key={p.id}
                                    className="border border-[#27272A] bg-[#18181B] shadow-none transition-colors hover:border-zinc-700"
                                >
                                    <CardContent className="flex h-full flex-col justify-between space-y-4 p-5">
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="rounded-md border border-[#27272A] bg-[#111114] px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-white tabular-nums">
                                                    {p.code}
                                                </span>
                                                <span className="text-xs font-medium text-[#E50914] tabular-nums">
                                                    {p.discount_type ===
                                                    'percentage'
                                                        ? `Diskon ${p.discount_value}%`
                                                        : `Hemat Rp ${p.discount_value.toLocaleString('id-ID')}`}
                                                </span>
                                            </div>

                                            <div className="text-sm font-semibold text-zinc-100">
                                                {p.title}
                                            </div>
                                            <p className="line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                                                {p.description}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-dashed border-[#27272A] pt-3.5">
                                            <span className="text-xs text-[#71717A] tabular-nums">
                                                Min. Rp{' '}
                                                {p.min_purchase.toLocaleString(
                                                    'id-ID',
                                                )}
                                            </span>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    handleCopyVoucher(p.code)
                                                }
                                                className="h-8 rounded-lg border-[#27272A] bg-[#111114] px-3 text-xs text-zinc-200 hover:border-zinc-700 hover:bg-[#222226] hover:text-white"
                                            >
                                                {copiedCode === p.code ? (
                                                    <>
                                                        <CheckCircle2
                                                            className="mr-1.5 size-3.5 text-emerald-400"
                                                            aria-hidden="true"
                                                        />
                                                        Tersalin
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy
                                                            className="mr-1.5 size-3.5 text-zinc-400"
                                                            aria-hidden="true"
                                                        />
                                                        Salin Kode
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}

                {/* Section: Film Segera Tayang (Upcoming) */}
                <section className="space-y-6">
                    <div className="flex flex-col gap-1 border-b border-[#27272A] pb-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-xl font-semibold tracking-tight text-[#FAFAFA] sm:text-2xl">
                                Segera Tayang
                            </h2>
                            <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                                Film pilihan yang akan segera hadir di layar
                                lebar.
                            </p>
                        </div>

                        <Link href="/movies?status=upcoming">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 p-0 text-xs text-[#A1A1AA] hover:bg-transparent hover:text-white"
                            >
                                Lihat Semua ({upcoming.length})
                                <ArrowRight
                                    className="ml-1.5 size-3.5"
                                    aria-hidden="true"
                                />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {upcoming.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>

                {/* Section: Pilihan Studio Teater (Editorial Specification Strip, no boxed icons) */}
                <section className="space-y-6 rounded-2xl border border-[#27272A] bg-[#111114] p-6 sm:p-8">
                    <div className="border-b border-[#27272A] pb-4">
                        <h2 className="text-lg font-semibold text-[#FAFAFA] sm:text-xl">
                            Pilihan Studio Teater
                        </h2>
                        <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                            Standar proyeksi resolusi tinggi dan tata suara
                            sinematik di setiap studio CinePass.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3 md:gap-8">
                        <div className="space-y-2 border-l-2 border-[#E50914] pl-4">
                            <span className="font-mono text-xs text-[#71717A]">
                                Studio 01
                            </span>
                            <h3 className="text-base font-semibold text-white">
                                IMAX Laser
                            </h3>
                            <p className="text-xs leading-relaxed text-[#A1A1AA]">
                                Layar berdimensi besar dengan proyeksi 4K
                                berjarak pandang penuh dan audio surround
                                terkalibrasi.
                            </p>
                        </div>

                        <div className="space-y-2 border-l-2 border-[#27272A] pl-4">
                            <span className="font-mono text-xs text-[#71717A]">
                                Studio 02
                            </span>
                            <h3 className="text-base font-semibold text-white">
                                VIP Premiere Suite
                            </h3>
                            <p className="text-xs leading-relaxed text-[#A1A1AA]">
                                Kursi sofa kulit elektrik recliner ergonomis
                                dengan jarak antar baris yang lega dan privat.
                            </p>
                        </div>

                        <div className="space-y-2 border-l-2 border-[#27272A] pl-4">
                            <span className="font-mono text-xs text-[#71717A]">
                                Studio 03
                            </span>
                            <h3 className="text-base font-semibold text-white">
                                Dolby Atmos Teater
                            </h3>
                            <p className="text-xs leading-relaxed text-[#A1A1AA]">
                                Tata suara spasial multidimensi yang bergerak
                                presisi di sekeliling ruangan teater.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section: Lokasi Bioskop */}
                <section id="lokasi-bioskop" className="scroll-mt-24 space-y-6">
                    <div className="border-b border-[#27272A] pb-4">
                        <h2 className="text-xl font-semibold text-[#FAFAFA] sm:text-2xl">
                            Lokasi Bioskop
                        </h2>
                        <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                            Cabang bioskop CinePass yang siap melayani Anda.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {cinemas.map((c) => (
                            <div
                                key={c.id}
                                className="flex flex-col justify-between space-y-3 rounded-xl border border-[#27272A] bg-[#18181B] p-5 transition-colors hover:border-zinc-700"
                            >
                                <div className="space-y-1.5">
                                    <div className="flex items-center gap-2">
                                        <MapPin
                                            className="size-4 shrink-0 text-[#E50914]"
                                            aria-hidden="true"
                                        />
                                        <span className="text-sm font-semibold text-white">
                                            {c.name}
                                        </span>
                                    </div>
                                    <div className="text-xs font-medium text-[#A1A1AA]">
                                        {c.city}
                                    </div>
                                    <p className="line-clamp-2 text-xs leading-relaxed text-[#71717A]">
                                        {c.address}
                                    </p>
                                </div>
                                <div className="border-t border-[#27272A] pt-3 text-xs font-medium text-zinc-300 tabular-nums">
                                    {c.studios_count} Studio Teater
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </CinemaLayout>
    );
}
