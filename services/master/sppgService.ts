import api from "@/lib/api";
import { type ApiListResponse } from "@/lib/transaksiPembelian";

export type Sppg = {
    id: number;
    kode_sppg: string;
    nama_sppg: string;
    alamat: string;
    nama_yayasan: string;
    nama_penanggungjawab: string;
    no_penanggungjawab: string;
};

export type SppgPayload = {
    kode_sppg: string;
    nama_sppg: string;
    alamat: string;
    nama_yayasan: string;
    nama_penanggungjawab: string;
    no_penanggungjawab: string;
};

export type SppgParams = {
    search?: string;
    sortField?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    perPage?: number;
};

export const getSppg = async (
    params: SppgParams
): Promise<ApiListResponse<Sppg>> => {
    const response = await api.get<ApiListResponse<Sppg>>(
        "/sppg",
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

export const createSppg = async (
    payload: SppgPayload
) => {
    const response = await api.post(
        "/sppg",
        payload
    );

    return response.data;
};

export const updateSppg = async (
    id: number,
    payload: SppgPayload
) => {
    const response = await api.put(
        `/sppg/${id}`,
        payload
    );

    return response.data;
};

export const deleteSppg = async (
    id: number
) => {
    const response = await api.delete(
        `/sppg/${id}`
    );

    return response.data;
};