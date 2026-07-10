import api from "@/lib/api";

export type SppgOption = {
    id: number;
    nama_sppg: string;
};

export type InvoiceRow = {
    id: number;
    tanggal_kirim: string | null;
    tanggal_invoice: string | null;
    nomor_invoice: string;
    no_po: string;
    sppg: string;
    pendapatan: number;
    status_pembayaran: string;
};

export type PemasukanRow = {
    id: number;
    tanggal: string | null;
    jenis: string;
    jumlah: number;
    keterangan: string;
};

export type PengeluaranPembelanjaanRow = {
    id: number;
    tanggal: string | null;
    nama_barang: string;
    kategori: string;
    nama_supplier: string;
    qty: number;
    satuan: string;
    harga_satuan: number;
    total: number;
};

export type PengeluaranRow = {
    id: number;
    tanggal: string | null;
    nama_operasional: string;
    qty: number;
    satuan: string;
    harga_satuan: number;
    total: number;
};

export type ReportData = {
    filters: {
        tanggal_awal: string;
        tanggal_akhir: string;
        sppg_id: number | null;
        sppg: string | null;
    };
    summary: {
        total_pendapatan_penjualan: number;
        total_pemasukan_lain: number;
        total_pengeluaran_pembelanjaan: number;
        total_pengeluaran_operasional: number;
        total_pengeluaran: number;
        laba_bersih: number;
    };
    invoice_rows: InvoiceRow[];
    pemasukan_rows: PemasukanRow[];
    pengeluaran_pembelanjaan_rows: PengeluaranPembelanjaanRow[];
    pengeluaran_rows: PengeluaranRow[];
    sppg_options: SppgOption[];
};

type ApiDetailResponse<T> = {
    message: string;
    data: T;
};

export interface LabaRugiParams {
    tanggal_awal?: string;
    tanggal_akhir?: string;
    sppg_id?: string;
}

export const getLabaRugiReport = async (
    params: LabaRugiParams
) => {
    const response =
        await api.get<ApiDetailResponse<ReportData>>(
            "/laporan/laba-rugi-transaksional",
            {
                params,
            }
        );

    return response.data.data;
};