import api from "@/lib/api";
import { ApiListResponse } from "@/lib/transaksiPembelian";

export type Pengeluaran = {
    id: number;
    nama_operasional: string;
    tanggal_keluar: string;
    qty: number | string;
    satuan: string;
    harga_satuan: number | string;
};

export type SortField =
    | keyof Pengeluaran
    | "total";

export interface PengeluaranParams {
    search?: string;
    sort_field?: SortField;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
}

export const getPengeluaran = async (
    params: PengeluaranParams
) => {
    const response = await api.get<
        ApiListResponse<Pengeluaran>
    >("/pengeluaran", {
        params: {
            ...params,
            sort_field:
                params.sort_field === "total"
                    ? "harga_satuan"
                    : params.sort_field,
        },
    });

    return response.data;
};