import api from "@/lib/api";

export type GudangOption = {
    id: number;
    nama_gudang: string;
};

export type StockRow = {
    id: number;
    nama_barang: string;
    nama_gudang: string | null;
    qty: number;
    satuan_terkecil: string;
    harga_beli: number;
    jenis_stok: "kering" | "basah";
    tanggal_masuk: string | null;
    nilai_stok: number;
};

export type SummaryPerGudang = {
    nama_gudang: string;
    total_qty: number;
    total_nilai_stok: number;
    items: StockRow[];
};

export type ReportData = {
    message?: string;
    data: StockRow[];
    meta: {
        periode: "harian" | "mingguan" | "bulanan" | "tahunan";
        tanggal_acuan: string;
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number | null;
        to: number | null;
    };
    summary: {
        total_qty: number;
        total_nilai_stok: number;
        per_gudang: SummaryPerGudang[];
    };
};

export interface LaporanStokBarangParams {
    search?: string;
    gudang_id?: string;
    jenis_stok?: "" | "kering" | "basah";
    periode?: "harian" | "mingguan" | "bulanan" | "tahunan";
    tanggal?: string;
    sort_field?:
    | "id"
    | "nama_barang"
    | "nama_gudang"
    | "qty"
    | "satuan_terkecil"
    | "harga_beli"
    | "jenis_stok"
    | "nilai_stok"
    | "tanggal_masuk";
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
}

export const getLaporanStokBarang = async (
    params: LaporanStokBarangParams
) => {
    const response = await api.get<ReportData>(
        "/laporan/stok-barang",
        {
            params,
        }
    );

    return response.data;
};

export const getGudangOptions = async () => {
    const response = await api.get<{
        data: GudangOption[];
    }>("/gudang", {
        params: {
            per_page: 100,
        },
    });

    return response.data.data ?? [];
};