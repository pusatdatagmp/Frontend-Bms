import api from "@/lib/api";
import { type ApiListResponse } from "@/lib/transaksiPembelian";

export type Supplier = {
    id: number;
    nama: string;
    alamat: string;
    no_telp: string;
    kategori: string;
};

export type SupplierPayload = {
    nama: string;
    alamat: string;
    no_telp: string;
    kategori: string;
};

export type SupplierParams = {
    search?: string;
    sortField?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    perPage?: number;
};

export const getSupplier = async (
    params: SupplierParams
): Promise<ApiListResponse<Supplier>> => {
    const response = await api.get<ApiListResponse<Supplier>>(
        "/supplier",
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

export const createSupplier = async (
    payload: SupplierPayload
) => {
    const response = await api.post(
        "/supplier",
        payload
    );

    return response.data;
};

export const updateSupplier = async (
    id: number,
    payload: SupplierPayload
) => {
    const response = await api.put(
        `/supplier/${id}`,
        payload
    );

    return response.data;
};

export const deleteSupplier = async (
    id: number
) => {
    const response = await api.delete(
        `/supplier/${id}`
    );

    return response.data;
};