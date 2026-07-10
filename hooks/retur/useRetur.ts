import { useQuery } from "@tanstack/react-query";
import {
    getRetur,
    ReturParams,
} from "@/services/retur/returService";

export const useRetur = (
    params: ReturParams
) => {
    return useQuery({
        queryKey: [
            "retur-rusak",
            params.search,
            params.sort_field,
            params.sort_order,
            params.page,
            params.per_page,
        ],
        queryFn: () => getRetur(params),
        placeholderData: (prev) => prev,
    });
};