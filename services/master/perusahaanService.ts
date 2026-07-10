import api from "@/lib/api";
import type { ApiListResponse } from "@/lib/transaksiPembelian";

export type Perusahaan = {
    id: number;
    nama_perusahaan: string;
    alamat: string;
    nama_pic: string;
    tema_invoice: string;
    logo_url: string | null;
};

export type PerusahaanParams = {
    search?: string;
    sort_field?: keyof Perusahaan;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
};

export type PerusahaanForm = {
    nama_perusahaan: string;
    alamat: string;
    nama_pic: string;
    tema_invoice: string;
};

export const getPerusahaan = async (
    params: PerusahaanParams
): Promise<ApiListResponse<Perusahaan>> => {
    const { data } =
        await api.get<ApiListResponse<Perusahaan>>(
            "/perusahaan",
            { params }
        );

    return data;
};

export const createPerusahaan = async (
    formData: FormData
) => {
    const { data } = await api.post(
        "/perusahaan",
        formData
    );

    return data;
};

export const updatePerusahaan = async (
    id: number,
    formData: FormData
) => {
    formData.append("_method", "PUT");

    const { data } = await api.post(
        `/perusahaan/${id}`,
        formData
    );

    return data;
};

export const deletePerusahaan = async (
    id: number
) => {
    const { data } = await api.delete(
        `/perusahaan/${id}`
    );

    return data;
};