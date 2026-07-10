import { useQuery } from "@tanstack/react-query";
import {
    getPemasukan,
    PemasukanParams,
} from "@/services/pemasukan/pemasukanService";

export const QUERY_KEYS = {
    PEMASUKAN: ["pemasukan"] as const,
};

export const usePemasukan = (
    params: PemasukanParams
) => {
    return useQuery({
        queryKey: [
            ...QUERY_KEYS.PEMASUKAN,
            params.search,
            params.sort_field,
            params.sort_order,
            params.page,
            params.per_page,
        ],
        queryFn: () => getPemasukan(params),
        placeholderData: (prev) => prev,
    });
};