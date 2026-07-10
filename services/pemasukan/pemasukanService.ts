import api from "@/lib/api";
import { ApiListResponse } from "@/lib/transaksiPembelian";

export type Pemasukan = {
    id: number;
    tanggal: string;
    jenis: "modal" | "hutang";
    jumlah: number | string;
    keterangan: string;
};

export interface PemasukanParams {
    search?: string;
    sort_field?: keyof Pemasukan;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
}

export const getPemasukan = async (
    params: PemasukanParams
) => {
    const response = await api.get<
        ApiListResponse<Pemasukan>
    >("/pemasukan", {
        params,
    });

    return response.data;
};