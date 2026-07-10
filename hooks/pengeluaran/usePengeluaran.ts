import { useQuery } from "@tanstack/react-query";
import {
    getPengeluaran,
    PengeluaranParams,
} from "@/services/pengeluaran/pengeluaranService";

export const QUERY_KEYS = {
    PENGELUARAN: ["pengeluaran"] as const,
};

export const usePengeluaran = (
    params: PengeluaranParams
) => {
    return useQuery({
        queryKey: [
            ...QUERY_KEYS.PENGELUARAN,
            params.search,
            params.sort_field,
            params.sort_order,
            params.page,
            params.per_page,
        ],
        queryFn: () => getPengeluaran(params),
        placeholderData: (prev) => prev,
    });
};