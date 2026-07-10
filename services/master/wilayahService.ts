import api from "@/lib/api";
import { type ApiListResponse } from "@/lib/transaksiPembelian";

export type Wilayah = {
    id: number;
    nama: string;
    alamat: string;
};

export type WilayahParams = {
    search?: string;
    sortField?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    perPage?: number;
};

export type WilayahPayload = {
    nama: string;
    alamat: string;
};

export const getWilayah = async (
    params: WilayahParams
): Promise<ApiListResponse<Wilayah>> => {
    const response = await api.get<ApiListResponse<Wilayah>>(
        "/wilayah",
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

export const createWilayah = async (
    payload: WilayahPayload
) => {
    const response = await api.post(
        "/wilayah",
        payload
    );

    return response.data;
};

export const updateWilayah = async (
    id: number,
    payload: WilayahPayload
) => {
    const response = await api.put(
        `/wilayah/${id}`,
        payload
    );

    return response.data;
};

export const deleteWilayah = async (
    id: number
) => {
    const response = await api.delete(
        `/wilayah/${id}`
    );

    return response.data;
};