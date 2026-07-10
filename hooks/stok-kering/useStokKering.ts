import { useQuery } from "@tanstack/react-query";
import {
    getStokKering,
    StokKeringParams,
} from "@/services/stok-kering/stokKeringService";

export const QUERY_KEYS = {
    STOK_KERING: ["stok-kering"] as const,
    STOK_KERING_OPTIONS: ["stok-kering-options"] as const,
    STOK_BASAH_OPTIONS: ["stok-basah-options"] as const,
    RETUR_RUSAK: ["retur-rusak"] as const,
};

export const useStokKering = (
    params: StokKeringParams
) => {
    return useQuery({
        queryKey: [
            ...QUERY_KEYS.STOK_KERING,
            params.search,
            params.sort_field,
            params.sort_order,
            params.page,
            params.per_page,
        ],
        queryFn: () => getStokKering(params),
        placeholderData: (prev) => prev,
    });
};