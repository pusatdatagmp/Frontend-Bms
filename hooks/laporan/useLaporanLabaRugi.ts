import { useQuery } from "@tanstack/react-query";

import {
    getLabaRugiReport,
    LabaRugiParams,
} from "@/services/laporan/laporanLabaRugiService";

export const QUERY_KEYS = {
    LAPORAN_LABA_RUGI: [
        "laporan-laba-rugi",
    ] as const,
};

export const useLaporanLabaRugi = (
    params: LabaRugiParams
) => {
    return useQuery({
        queryKey: [
            ...QUERY_KEYS.LAPORAN_LABA_RUGI,
            params.tanggal_awal,
            params.tanggal_akhir,
            params.sppg_id,
        ],
        queryFn: () =>
            getLabaRugiReport(params),

        placeholderData: (prev) => prev,
    });
};