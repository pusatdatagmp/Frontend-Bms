import api from "@/lib/api";
import type { ApiListResponse } from "@/lib/transaksiPembelian";

export type Karyawan = {
    id: number;
    nama: string;
    alamat: string;
    no_hp: string;
    jabatan: string;
    tanggal_masuk: string;
    status: "aktif" | "non aktif";
};

export type KaryawanForm = Omit<
    Karyawan,
    "id"
>;

export type KaryawanParams = {
    search?: string;
    sort_field?: keyof Karyawan;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
};

export const getKaryawan = async (
    params: KaryawanParams
): Promise<
    ApiListResponse<Karyawan>
> => {
    const { data } =
        await api.get<
            ApiListResponse<Karyawan>
        >("/karyawan", {
            params,
        });

    return data;
};

export const createKaryawan =
    async (
        payload: KaryawanForm
    ) => {
        const { data } =
            await api.post(
                "/karyawan",
                payload
            );

        return data;
    };

export const updateKaryawan =
    async (
        id: number,
        payload: KaryawanForm
    ) => {
        const { data } =
            await api.put(
                `/karyawan/${id}`,
                payload
            );

        return data;
    };

export const deleteKaryawan =
    async (
        id: number
    ) => {
        const { data } =
            await api.delete(
                `/karyawan/${id}`
            );

        return data;
    };