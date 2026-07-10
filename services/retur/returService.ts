import api from "@/lib/api";
import { ApiListResponse } from "@/lib/transaksiPembelian";

export type GudangOption = {
    id: number;
    nama_gudang: string;
};

export type StockItem = {
    id: number;
    gudang_id: number;
    nama_barang: string;
    qty: number | string;
    satuan_terkecil: string;
    harga_beli: number | string;
    gudang?: GudangOption | null;
};

export type ReturItem = {
    id: number;
    gudang_id: number;
    jenis_stok: "kering" | "basah";
    nama_barang: string;
    qty_retur: number | string;
    satuan_terkecil: string;
    harga_beli: number | string;
    alasan: string;
    gudang?: GudangOption | null;
};

export interface ReturParams {
    search?: string;
    sort_field?: keyof ReturItem;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
}

export const getRetur = async (
    params: ReturParams
) => {
    const response =
        await api.get<ApiListResponse<ReturItem>>(
            "/retur-rusak",
            {
                params,
            }
        );

    return response.data;
};

export const getGudangOptions = async () => {
    const response =
        await api.get<ApiListResponse<GudangOption>>(
            "/gudang",
            {
                params: {
                    per_page: 100,
                },
            }
        );

    return response.data.data ?? [];
};

export const getStokKeringOptions = async () => {
    const response =
        await api.get<ApiListResponse<StockItem>>(
            "/stok-kering",
            {
                params: {
                    per_page: 100,
                },
            }
        );

    return response.data.data ?? [];
};

export const getStokBasahOptions = async () => {
    const response =
        await api.get<ApiListResponse<StockItem>>(
            "/stok-basah",
            {
                params: {
                    per_page: 100,
                },
            }
        );

    return response.data.data ?? [];
};