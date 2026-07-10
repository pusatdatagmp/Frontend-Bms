import api from "@/lib/api";
import { type ApiListResponse } from "@/lib/transaksiPembelian";

export const DEFAULT_PRODUCT_CATEGORY = "Umum";

export type Produk = {
    id: number;
    sku: string;
    nama: string;
    kategori: string;
    satuan: string;
};

export type ProdukPayload = {
    sku: string;
    nama: string;
    kategori: string;
    satuan: string;
};

export type ProdukParams = {
    search?: string;
    sortField?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    perPage?: number;
};

export const getProduk = async (
    params: ProdukParams
): Promise<ApiListResponse<Produk>> => {
    const response = await api.get<ApiListResponse<Produk>>(
        "/produk",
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

export const createProduk = async (
    payload: ProdukPayload
) => {
    const response = await api.post(
        "/produk",
        payload
    );

    return response.data;
};

export const updateProduk = async (
    id: number,
    payload: ProdukPayload
) => {
    const response = await api.put(
        `/produk/${id}`,
        payload
    );

    return response.data;
};

export const deleteProduk = async (
    id: number
) => {
    const response = await api.delete(
        `/produk/${id}`
    );

    return response.data;
};