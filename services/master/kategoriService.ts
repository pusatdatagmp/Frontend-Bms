import api from "@/lib/api";
import type { ApiListResponse } from "@/lib/transaksiPembelian";

export type Kategori = {
    id: number;
    kode: string;
    nama_satuan: string;
};

export type KategoriForm = Omit<
    Kategori,
    "id"
>;

export type KategoriParams = {
    search?: string;
    sort_field?: keyof Kategori;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
};

export const getKategori = async (
    params: KategoriParams
): Promise<ApiListResponse<Kategori>> => {
    const { data } = await api.get<
        ApiListResponse<Kategori>
    >("/kategori", {
        params,
    });

    return data;
};

export const createKategori = async (
    payload: KategoriForm
) => {
    const { data } = await api.post(
        "/kategori",
        payload
    );

    return data;
};

export const updateKategori = async (
    id: number,
    payload: KategoriForm
) => {
    const { data } = await api.put(
        `/kategori/${id}`,
        payload
    );

    return data;
};

export const deleteKategori = async (
    id: number
) => {
    const { data } = await api.delete(
        `/kategori/${id}`
    );

    return data;
};