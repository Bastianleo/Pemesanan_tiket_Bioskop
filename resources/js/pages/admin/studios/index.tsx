import { Head, Link, router, useForm } from '@inertiajs/react';
import { Grid3X3, Layers, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AdminLayout from '@/layouts/admin-layout';
import type { Cinema, Studio } from '@/types';

interface Props {
    studios: {
        data: (Studio & { cinema: Cinema; seats_count: number })[];
        current_page: number;
        last_page: number;
        total: number;
    };
    cinemas: Cinema[];
    filters: {
        cinema_id?: string;
    };
}

export default function AdminStudiosIndex({ studios, cinemas }: Props) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        cinema_id: cinemas[0]?.id?.toString() || '',
        name: '',
        type: 'regular',
        price_multiplier: 1.0,
        rows_count: 6,
        cols_count: 10,
    });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/studios', {
            onSuccess: () => {
                setIsCreateOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (s: Studio) => {
        if (
            confirm(
                `Hapus studio '${s.name}'? Seluruh denah kursi dan jadwal di dalamnya akan terhapus.`,
            )
        ) {
            router.delete(`/admin/studios/${s.id}`);
        }
    };

    const getTypeBadge = (type: string) => {
        switch (type) {
            case 'imax':
                return (
                    <Badge className="border-blue-500/20 bg-blue-500/10 text-blue-400">
                        IMAX Laser
                    </Badge>
                );
            case 'vip_premiere':
                return (
                    <Badge className="border-amber-500/20 bg-amber-500/10 text-amber-400">
                        VIP Premiere
                    </Badge>
                );
            case 'deluxe':
                return (
                    <Badge className="border-purple-500/20 bg-purple-500/10 text-purple-400">
                        Deluxe
                    </Badge>
                );
            default:
                return (
                    <Badge className="bg-zinc-800 text-zinc-300">Regular</Badge>
                );
        }
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Studio & Denah Kursi - Admin" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 border-b border-[#27272A] pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            Manajemen Studio & Teater
                        </h1>
                        <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                            Kelola kapasitas, tipe audio visual studio, dan
                            denah kursi per teater.
                        </p>
                    </div>

                    <Button
                        onClick={() => setIsCreateOpen(true)}
                        className="h-9 rounded-lg bg-[#E50914] px-4 text-xs font-medium text-white hover:bg-[#C10711]"
                    >
                        <Plus className="mr-1.5 size-4" aria-hidden="true" />
                        Tambah Studio Baru
                    </Button>
                </div>

                {studios.data.length === 0 ? (
                    <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-[#27272A] bg-[#111114] p-6 text-center">
                        <Layers
                            className="mb-2.5 size-8 text-[#71717A]"
                            aria-hidden="true"
                        />
                        <h3 className="text-sm font-semibold text-white">
                            Belum Ada Studio Terdaftar
                        </h3>
                        <p className="mt-1 text-xs text-[#71717A]">
                            Tambahkan studio baru untuk mulai mengatur denah
                            kursi dan jadwal tayang.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {studios.data.map((s) => (
                            <Card
                                key={s.id}
                                className="rounded-xl border-[#27272A] bg-[#18181B] shadow-none transition-colors hover:border-zinc-700"
                            >
                                <CardContent className="flex h-full flex-col justify-between p-5">
                                    <div>
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-2">
                                                <Layers
                                                    className="size-4 shrink-0 text-[#E50914]"
                                                    aria-hidden="true"
                                                />
                                                <h3 className="text-base font-semibold text-white">
                                                    {s.name}
                                                </h3>
                                            </div>
                                            {getTypeBadge(
                                                s.studio_type ||
                                                    s.type ||
                                                    'regular',
                                            )}
                                        </div>

                                        <p className="mt-2.5 text-xs font-medium text-[#A1A1AA]">
                                            {s.cinema?.name} ({s.cinema?.city})
                                        </p>
                                        <div className="mt-2 flex items-center gap-3 text-xs text-[#71717A] tabular-nums">
                                            <span>
                                                Kapasitas:{' '}
                                                <strong className="text-zinc-200">
                                                    {s.seats_count ||
                                                        s.total_seats}{' '}
                                                    kursi
                                                </strong>
                                            </span>
                                            <span aria-hidden="true">•</span>
                                            <span>
                                                Multiplier:{' '}
                                                <strong className="font-mono text-zinc-200">
                                                    {s.price_multiplier}x
                                                </strong>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-[#27272A] pt-3">
                                        <Link href={`/admin/studios/${s.id}`}>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-8 rounded-lg border-[#27272A] bg-[#111114] text-xs text-zinc-200 hover:border-zinc-700 hover:bg-[#222226] hover:text-white"
                                            >
                                                <Grid3X3
                                                    className="mr-1.5 size-3.5 text-[#E50914]"
                                                    aria-hidden="true"
                                                />
                                                Denah Kursi
                                            </Button>
                                        </Link>

                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Hapus studio ${s.name}`}
                                            onClick={() => handleDelete(s)}
                                            className="size-8 text-red-400 hover:bg-red-950/40 hover:text-red-300"
                                        >
                                            <Trash2
                                                className="size-3.5"
                                                aria-hidden="true"
                                            />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Create Studio Modal */}
                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogContent className="border-zinc-800 bg-zinc-950 text-white sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>
                                Tambah Studio & Buat Denah Kursi
                            </DialogTitle>
                            <DialogDescription className="text-zinc-400">
                                Generator denah otomatis akan membuat baris A-Z
                                dan nomor kursi.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={handleCreate}
                            className="space-y-4 pt-2"
                        >
                            <div className="grid gap-2">
                                <Label htmlFor="cinema_select">
                                    Pilih Lokasi Bioskop *
                                </Label>
                                <Select
                                    value={data.cinema_id}
                                    onValueChange={(val) =>
                                        setData('cinema_id', val)
                                    }
                                >
                                    <SelectTrigger className="border-zinc-800 bg-zinc-900 text-zinc-200">
                                        <SelectValue placeholder="Pilih Bioskop" />
                                    </SelectTrigger>
                                    <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-200">
                                        {cinemas.map((c) => (
                                            <SelectItem
                                                key={c.id}
                                                value={c.id.toString()}
                                            >
                                                {c.name} - {c.city}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="studio_name">
                                    Nama Studio *
                                </Label>
                                <Input
                                    id="studio_name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    placeholder="Contoh: Studio 1 - Dolby Atmos"
                                    className="border-zinc-800 bg-zinc-900"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="studio_type">
                                        Tipe Studio *
                                    </Label>
                                    <Select
                                        value={data.type}
                                        onValueChange={(val: any) =>
                                            setData('type', val)
                                        }
                                    >
                                        <SelectTrigger className="border-zinc-800 bg-zinc-900 text-zinc-200">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-200">
                                            <SelectItem value="regular">
                                                Regular
                                            </SelectItem>
                                            <SelectItem value="deluxe">
                                                Deluxe
                                            </SelectItem>
                                            <SelectItem value="imax">
                                                IMAX Laser
                                            </SelectItem>
                                            <SelectItem value="vip_premiere">
                                                VIP Premiere
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="price_multiplier">
                                        Pengali Harga *
                                    </Label>
                                    <Input
                                        id="price_multiplier"
                                        type="number"
                                        step="0.05"
                                        value={data.price_multiplier}
                                        onChange={(e) =>
                                            setData(
                                                'price_multiplier',
                                                parseFloat(e.target.value) ||
                                                    1.0,
                                            )
                                        }
                                        className="border-zinc-800 bg-zinc-900"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-4">
                                <div className="text-xs font-semibold text-zinc-300">
                                    Generator Grid Kursi Otomatis
                                </div>
                                <p className="text-[11px] text-zinc-500">
                                    Tentukan jumlah baris (A, B, C..) dan kolom
                                    per baris (1, 2, 3..).
                                </p>

                                <div className="mt-3 grid grid-cols-2 gap-4">
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="rows_count"
                                            className="text-xs"
                                        >
                                            Jumlah Baris (A-Z)
                                        </Label>
                                        <Input
                                            id="rows_count"
                                            type="number"
                                            min={2}
                                            max={15}
                                            value={data.rows_count}
                                            onChange={(e) =>
                                                setData(
                                                    'rows_count',
                                                    parseInt(e.target.value) ||
                                                        6,
                                                )
                                            }
                                            className="h-8 border-zinc-800 bg-zinc-950 text-xs"
                                        />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="cols_count"
                                            className="text-xs"
                                        >
                                            Kursi per Baris
                                        </Label>
                                        <Input
                                            id="cols_count"
                                            type="number"
                                            min={4}
                                            max={20}
                                            value={data.cols_count}
                                            onChange={(e) =>
                                                setData(
                                                    'cols_count',
                                                    parseInt(e.target.value) ||
                                                        10,
                                                )
                                            }
                                            className="h-8 border-zinc-800 bg-zinc-950 text-xs"
                                        />
                                    </div>
                                </div>

                                <div className="mt-3 text-right text-xs font-medium text-red-400">
                                    Total: {data.rows_count * data.cols_count}{' '}
                                    Kursi
                                </div>
                            </div>

                            <DialogFooter className="pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsCreateOpen(false)}
                                    className="border-[#27272A] bg-[#18181B] text-zinc-200 hover:bg-[#222226]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-[#E50914] font-medium text-white hover:bg-[#C10711]"
                                >
                                    Buat Studio & Denah
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AdminLayout>
    );
}
