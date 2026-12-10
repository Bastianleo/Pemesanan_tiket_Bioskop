import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Clock, Film, Play, Ticket } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogTitle,
} from '@/components/ui/dialog';
import type { Movie } from '@/types';

interface Props {
    movies: Movie[];
}

export default function HeroSlider({ movies }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [trailerUrl, setTrailerUrl] = useState<string | null>(null);
    const [isPaused, setIsPaused] = useState(false);

    if (!movies || movies.length === 0) return null;

    useEffect(() => {
        if (movies.length <= 1 || isPaused || trailerUrl !== null) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % movies.length);
        }, 10000);

        return () => clearInterval(interval);
    }, [movies.length, isPaused, trailerUrl]);

    const currentMovie = movies[currentIndex];

    const getEmbedUrl = (url: string | null) => {
        if (!url) return null;
        const regExp =
            /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11
            ? `https://www.youtube.com/embed/${match[2]}?autoplay=1`
            : url;
    };

    return (
        <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative h-[480px] w-full overflow-hidden bg-[#09090B] sm:h-[560px]"
        >
            {/* Banner Background Image with Fade Effect */}
            <div className="absolute inset-0">
                <img
                    src={currentMovie.banner_path || currentMovie.poster_path}
                    alt={currentMovie.title}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center brightness-[0.4] transition-opacity duration-500"
                />
                {/* Cinema Gradient overlays */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/80 to-transparent" />
            </div>

            {/* Content Container */}
            <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-4 pb-14 sm:px-6 lg:px-8 xl:px-12">
                <div className="max-w-2xl space-y-4">
                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#E50914] px-2.5 py-0.5 text-xs font-semibold text-white">
                            Pilihan Utama
                        </span>
                        <span className="rounded border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 text-xs font-medium text-zinc-300">
                            {currentMovie.rating_age}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-zinc-400">
                            <Clock className="size-3.5 text-zinc-400" />
                            <span>{currentMovie.duration_minutes} Menit</span>
                        </div>
                    </div>

                    {/* Movie Title */}
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {currentMovie.title}
                    </h1>

                    {/* Genres */}
                    <div className="flex flex-wrap gap-1.5">
                        {currentMovie.genres?.map((g) => (
                            <span
                                key={g.id}
                                className="rounded border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-zinc-400"
                            >
                                {g.name}
                            </span>
                        ))}
                    </div>

                    {/* Synopsis */}
                    <p className="line-clamp-2 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:line-clamp-3">
                        {currentMovie.synopsis}
                    </p>

                    {/* Cast Info */}
                    {currentMovie.cast && (
                        <div className="text-xs text-[#71717A]">
                            <span className="text-zinc-400">Pemeran: </span>
                            {currentMovie.cast}
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Link href={`/movies/${currentMovie.slug}`}>
                            <Button className="h-10 rounded-lg bg-[#E50914] px-6 text-sm font-medium text-white hover:bg-red-700">
                                <Ticket className="mr-2 size-4" />
                                Pesan Tiket
                            </Button>
                        </Link>

                        {currentMovie.trailer_url && (
                            <Button
                                variant="outline"
                                onClick={() =>
                                    setTrailerUrl(
                                        getEmbedUrl(currentMovie.trailer_url),
                                    )
                                }
                                className="h-10 rounded-lg border-zinc-700 bg-zinc-900/80 px-5 text-sm text-zinc-200 hover:bg-zinc-800 hover:text-white"
                            >
                                <Play className="mr-2 size-3.5 fill-current text-zinc-300" />
                                Tonton Trailer
                            </Button>
                        )}
                    </div>
                </div>

                {/* Slider Controls */}
                {movies.length > 1 && (
                    <div className="absolute right-4 bottom-8 flex items-center gap-3 sm:right-8">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label="Film sebelumnya"
                            onClick={() =>
                                setCurrentIndex(
                                    (prev) =>
                                        (prev - 1 + movies.length) %
                                        movies.length,
                                )
                            }
                            className="size-9 rounded-lg border-[#27272A] bg-[#18181B]/90 text-zinc-300 hover:bg-[#222226] hover:text-white"
                        >
                            <ChevronLeft className="size-4" aria-hidden="true" />
                        </Button>

                        <div className="flex items-center gap-1.5">
                            {movies.map((m, idx) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    aria-label={`Tampilkan slide ${idx + 1}: ${m.title}`}
                                    aria-current={
                                        currentIndex === idx ? 'true' : undefined
                                    }
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-1.5 rounded-full transition-colors duration-200 ${
                                        currentIndex === idx
                                            ? 'w-6 bg-[#E50914]'
                                            : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                                    }`}
                                />
                            ))}
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label="Film berikutnya"
                            onClick={() =>
                                setCurrentIndex(
                                    (prev) => (prev + 1) % movies.length,
                                )
                            }
                            className="size-9 rounded-lg border-[#27272A] bg-[#18181B]/90 text-zinc-300 hover:bg-[#222226] hover:text-white"
                        >
                            <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </Button>
                    </div>
                )}
            </div>

            {/* Cinematic Theater Trailer Modal */}
            {trailerUrl && (
                <Dialog
                    open={!!trailerUrl}
                    onOpenChange={() => setTrailerUrl(null)}
                >
                    <DialogContent className="overflow-hidden rounded-2xl border-[#27272A] bg-[#0E0E11] p-0 sm:max-w-4xl lg:max-w-5xl">
                        <div className="flex items-center justify-between border-b border-[#27272A] bg-[#141418] px-5 py-3.5 pr-14">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <span className="text-xs font-semibold tracking-wider text-[#E50914] uppercase">
                                    Trailer
                                </span>
                                <span className="text-zinc-600" aria-hidden="true">
                                    •
                                </span>
                                <DialogTitle className="truncate text-sm font-semibold text-white sm:text-base">
                                    {currentMovie.title}
                                </DialogTitle>
                            </div>
                        </div>
                        <div className="relative flex aspect-video w-full items-center justify-center bg-black">
                            <iframe
                                src={trailerUrl}
                                title={`Trailer ${currentMovie.title}`}
                                className="h-full w-full border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                        <div className="flex items-center justify-between border-t border-[#27272A] bg-[#111114] px-5 py-3.5 text-xs text-zinc-400">
                            <div className="flex min-w-0 items-center gap-2">
                                <Film
                                    className="size-3.5 shrink-0 text-zinc-400"
                                    aria-hidden="true"
                                />
                                <span className="truncate">
                                    {currentMovie.genres
                                        ?.map((g) => g.name)
                                        .join(' • ') || 'Bioskop Indonesia'}
                                </span>
                            </div>
                            <div className="flex shrink-0 items-center gap-2.5">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setTrailerUrl(null)}
                                    className="h-8 text-xs text-zinc-400 hover:text-white"
                                >
                                    Tutup
                                </Button>
                                <Link href={`/movies/${currentMovie.slug}`}>
                                    <Button
                                        type="button"
                                        size="sm"
                                        className="h-8 rounded-lg bg-[#E50914] px-4 text-xs font-medium text-white hover:bg-[#C10711]"
                                    >
                                        Beli Tiket
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
}
