import api from "@/lib/api";
import { ApiListResponse } from "@/lib/transaksiPembelian";

type GudangOption = {
    id: number;
    nama_gudang: string;
};

export type Product = {
    id: number;
    gudang_id: number;
    nama_barang: string;
    qty: number | string;
    satuan_terkecil: string;
    harga_beli: number | string;
    gudang?: GudangOption | null;
};

export type GroupedProduct = {
    id: string;
    gudang_id: number;
    nama_barang: string;
    qty: number;
    satuan_terkecil: string;
    harga_beli: number;
    gudang?: GudangOption | null;
};

export interface StokKeringParams {
    search?: string;
    sort_field?: keyof Product;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
}

export const getStokKering = async (
    params: StokKeringParams
) => {
    const response = await api.get<ApiListResponse<Product>>(
        "/stok-kering",
        {
            params,
        }
    );

    const data: GroupedProduct[] = (
        response.data.data ?? []
    ).map((item) => ({
        id: String(item.id),
        gudang_id: item.gudang_id,
        nama_barang: item.nama_barang,
        qty: Number(item.qty),
        satuan_terkecil: item.satuan_terkecil,
        harga_beli: Number(item.harga_beli),
        gudang: item.gudang ?? null,
    }));

    return {
        ...response.data,
        data,
    };
};