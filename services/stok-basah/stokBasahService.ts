import api from "@/lib/api";
import { ApiListResponse } from "@/lib/transaksiPembelian";

export interface StokBasahParams {
    search?: string;
    sort_field?: string;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
}

export interface GroupedProduct {
    id: string;
    gudang_id: number;
    nama_barang: string;
    qty: number;
    satuan_terkecil: string;
    harga_beli: number;
    gudang?: {
        id: number;
        nama_gudang: string;
    } | null;
}

export const getStokBasah = async (
    params: StokBasahParams
) => {
    const response = await api.get<
        ApiListResponse<any>
    >("/stok-basah", {
        params,
    });

    const mappedData: GroupedProduct[] =
        (response.data.data ?? []).map(
            (item: any) => ({
                id: String(item.id),
                gudang_id: item.gudang_id,
                nama_barang: item.nama_barang,
                qty: Number(item.qty),
                satuan_terkecil:
                    item.satuan_terkecil,
                harga_beli: Number(
                    item.harga_beli
                ),
                gudang:
                    item.gudang ?? null,
            })
        );

    return {
        ...response.data,
        data: mappedData,
    };
};