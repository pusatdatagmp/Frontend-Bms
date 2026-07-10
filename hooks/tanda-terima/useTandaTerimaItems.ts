import { useQuery } from "@tanstack/react-query";
import { getTandaTerimaItems } from "@/services/tanda-terima/tandaTerimaDetailService";

export const useTandaTerimaItems = (
    id: number,
    params: {
        search?: string;
        sort_field?: string;
        sort_order?: string;
        page?: number;
        per_page?: number;
    }
) => {
    return useQuery({
        queryKey: [
            "tanda-terima-items",
            id,
            params,
        ],

        queryFn: () =>
            getTandaTerimaItems(
                id,
                params
            ),

        enabled: !!id,
    });
};