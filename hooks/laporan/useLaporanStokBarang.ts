import { useQuery } from "@tanstack/react-query";
import {
    getLaporanStokBarang,
    LaporanStokBarangParams,
} from "@/services/laporan/laporanStokBarangService";

export const QUERY_KEYS = {
    LAPORAN_STOK_BARANG: [
        "laporan-stok-barang",
    ] as const,
};

export const useLaporanStokBarang = (
    params: LaporanStokBarangParams
) => {
    return useQuery({
        queryKey: [
            ...QUERY_KEYS.LAPORAN_STOK_BARANG,
            params.search,
            params.gudang_id,
            params.jenis_stok,
            params.periode,
            params.tanggal,
            params.sort_field,
            params.sort_order,
            params.page,
            params.per_page,
        ],
        queryFn: () =>
            getLaporanStokBarang(params),
        placeholderData: (prev) => prev,
    });
};