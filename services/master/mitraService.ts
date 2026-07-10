import api from "@/lib/api";
import { type ApiListResponse } from "@/lib/transaksiPembelian";

export type Mitra = {
    id: number;
    nama_yayasan: string;
    alamat: string;
    nama_pic: string;
    no_pic: string;
};

export type MitraPayload = {
    nama_yayasan: string;
    alamat: string;
    nama_pic: string;
    no_pic: string;
};

export type MitraParams = {
    search?: string;
    sortField?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    perPage?: number;
};

export const getMitra = async (
    params: MitraParams
): Promise<ApiListResponse<Mitra>> => {
    const response = await api.get<ApiListResponse<Mitra>>(
        "/mitra",
        {
            params: {
                search: params.search || undefined,
                sort_field: params.sortField,
                sort_order: params.sortOrder,
                page: params.page,
                per_page: params.perPage,
            },
        }
    );

    return response.data;
};

export const createMitra = async (
    payload: MitraPayload
) => {
    const response = await api.post(
        "/mitra",
        payload
    );

    return response.data;
};

export const updateMitra = async (
    id: number,
    payload: MitraPayload
) => {
    const response = await api.put(
        `/mitra/${id}`,
        payload
    );

    return response.data;
};

export const deleteMitra = async (
    id: number
) => {
    const response = await api.delete(
        `/mitra/${id}`
    );

    return response.data;
};