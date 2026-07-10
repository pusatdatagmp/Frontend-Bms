import api from "@/lib/api";
import { type ApiListResponse } from "@/lib/transaksiPembelian";

export type Gudang = {
    id: number;
    nama_gudang: string;
    alamat: string;
    nama_pic: string;
    no_pic: string;
};

export type GudangPayload = {
    nama_gudang: string;
    alamat: string;
    nama_pic: string;
    no_pic: string;
};

export type GudangParams = {
    search?: string;
    sortField?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    perPage?: number;
};

export const getGudang = async (
    params: GudangParams
): Promise<ApiListResponse<Gudang>> => {
    const response = await api.get<ApiListResponse<Gudang>>(
        "/gudang",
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

export const createGudang = async (
    payload: GudangPayload
) => {
    const response = await api.post(
        "/gudang",
        payload
    );

    return response.data;
};

export const updateGudang = async (
    id: number,
    payload: GudangPayload
) => {
    const response = await api.put(
        `/gudang/${id}`,
        payload
    );

    return response.data;
};

export const deleteGudang = async (
    id: number
) => {
    const response = await api.delete(
        `/gudang/${id}`
    );

    return response.data;
};