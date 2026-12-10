import { Head, router, useForm } from '@inertiajs/react';
import { Building2, Edit, MapPin, Phone, Plus, Trash2 } from 'lucide-react';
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
import AdminLayout from '@/layouts/admin-layout';
import type { Cinema } from '@/types';

interface Props {
    cinemas: {
        data: (Cinema & { studios_count: number })[];
        current_page: number;
        last_page: number;
        total: number;
    };
    filters: {
        search?: string;
    };
}

export default function AdminCinemasIndex({ cinemas }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCinema, setEditingCinema] = useState<Cinema | null>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        city: '',
        address: '',
        phone: '',
        is_active: true,
    });

    const openCreateModal = () => {
        setEditingCinema(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (c: Cinema) => {
        setEditingCinema(c);
        setData({
            name: c.name,
            city: c.city,
            address: c.address,
            phone: c.phone || '',
            is_active: c.is_active,
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingCinema) {
            put(`/admin/cinemas/${editingCinema.id}`, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post('/admin/cinemas', {
                onSuccess: () => setIsModalOpen(false),
            });
        }
    };

    const handleDelete = (c: Cinema) => {
        if (
            confirm(
                `Hapus bioskop '${c.name}'? Seluruh studio di dalamnya juga akan terhapus.`,
            )
        ) {
            router.delete(`/admin/cinemas/${c.id}`);
        }
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Bioskop - Admin" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 border-b border-[#27272A] pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            Manajemen Lokasi Bioskop
                        </h1>
                        <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                            Kelola cabang bioskop CinePass di berbagai kota dan
                            wilayah.
                        </p>
                    </div>

                    <Button
                        onClick={openCreateModal}
                        className="h-9 rounded-lg bg-[#E50914] px-4 text-xs font-medium text-white hover:bg-[#C10711]"
                    >
                        <Plus className="mr-1.5 size-4" aria-hidden="true" />
                        Tambah Bioskop Baru
                    </Button>
                </div>

                {cinemas.data.length === 0 ? (
                    <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-[#27272A] bg-[#111114] p-6 text-center">
                        <Building2
                            className="mb-2.5 size-8 text-[#71717A]"
                            aria-hidden="true"
                        />
                        <h3 className="text-sm font-semibold text-white">
                            Belum Ada Lokasi Bioskop
                        </h3>
                        <p className="mt-1 text-xs text-[#71717A]">
                            Tambahkan cabang bioskop pertama Anda untuk mulai
                            mengatur studio dan jadwal tayang.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {cinemas.data.map((c) => (
                            <Card
                                key={c.id}
                                className="rounded-xl border-[#27272A] bg-[#18181B] shadow-none transition-colors hover:border-zinc-700"
                            >
                                <CardContent className="flex h-full flex-col justify-between p-5">
                                    <div>
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-2">
                                                <Building2
                                                    className="size-4 shrink-0 text-[#E50914]"
                                                    aria-hidden="true"
                                                />
                                                <h3 className="text-base font-semibold text-white">
                                                    {c.name}
                                                </h3>
                                            </div>
                                            <Badge
                                                className={
                                                    c.is_active
                                                        ? 'shrink-0 border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                                        : 'shrink-0 bg-zinc-800 text-zinc-400'
                                                }
                                            >
                                                {c.is_active
                                                    ? 'Aktif'
                                                    : 'Nonaktif'}
                                            </Badge>
                                        </div>

                                        <div className="mt-3 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                                            <MapPin
                                                className="size-3.5 shrink-0 text-[#71717A]"
                                                aria-hidden="true"
                                            />
                                            <span>{c.city}</span>
                                        </div>
                                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#71717A]">
                                            {c.address}
                                        </p>
                                        {c.phone && (
                                            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#71717A] tabular-nums">
                                                <Phone
                                                    className="size-3 shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{c.phone}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-[#27272A] pt-3">
                                        <span className="text-xs font-medium text-[#A1A1AA] tabular-nums">
                                            {c.studios_count} Studio Teater
                                        </span>

                                        <div className="flex items-center gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                aria-label={`Edit bioskop ${c.name}`}
                                                onClick={() => openEditModal(c)}
                                                className="size-8 text-[#A1A1AA] hover:bg-[#222226] hover:text-white"
                                            >
                                                <Edit
                                                    className="size-3.5"
                                                    aria-hidden="true"
                                                />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                aria-label={`Hapus bioskop ${c.name}`}
                                                onClick={() => handleDelete(c)}
                                                className="size-8 text-red-400 hover:bg-red-950/40 hover:text-red-300"
                                            >
                                                <Trash2
                                                    className="size-3.5"
                                                    aria-hidden="true"
                                                />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Add / Edit Dialog */}
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogContent className="border-[#27272A] bg-[#111114] text-white sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>
                                {editingCinema
                                    ? 'Edit Bioskop'
                                    : 'Tambah Bioskop Baru'}
                            </DialogTitle>
                            <DialogDescription className="text-[#A1A1AA]">
                                Masukkan nama cabang, kota, dan kontak
                                operasional.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 pt-2"
                        >
                            <div className="grid gap-2">
                                <Label htmlFor="cinema_name">
                                    Nama Bioskop *
                                </Label>
                                <Input
                                    id="cinema_name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    placeholder="Contoh: CinePass Grand Mall"
                                    className="border-[#27272A] bg-[#18181B]"
                                    required
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="city">Kota *</Label>
                                <Input
                                    id="city"
                                    value={data.city}
                                    onChange={(e) =>
                                        setData('city', e.target.value)
                                    }
                                    placeholder="Contoh: Jakarta Pusat"
                                    className="border-[#27272A] bg-[#18181B]"
                                    required
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address">
                                    Alamat Lengkap *
                                </Label>
                                <Input
                                    id="address"
                                    value={data.address}
                                    onChange={(e) =>
                                        setData('address', e.target.value)
                                    }
                                    placeholder="Jl. Thamrin No. 1..."
                                    className="border-[#27272A] bg-[#18181B]"
                                    required
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="phone">Nomor Telepon</Label>
                                <Input
                                    id="phone"
                                    value={data.phone}
                                    onChange={(e) =>
                                        setData('phone', e.target.value)
                                    }
                                    placeholder="021-xxxxxx"
                                    className="border-[#27272A] bg-[#18181B]"
                                />
                            </div>

                            <DialogFooter className="pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsModalOpen(false)}
                                    className="border-[#27272A] bg-[#18181B] text-zinc-200 hover:bg-[#222226]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-[#E50914] font-medium text-white hover:bg-[#C10711]"
                                >
                                    Simpan
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AdminLayout>
    );
}
