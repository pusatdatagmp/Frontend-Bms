import { useQuery } from "@tanstack/react-query";
import { getPenjualan } from "@/services/penjualan/penjualanService";

type Params = {
    page: number;
    search: string;
    sortField: string;
    sortOrder: "asc" | "desc";
};

export const usePenjualan = (
    params: Params
) => {
    return useQuery({
        queryKey: [
            "penjualan",
            params.page,
            params.search,
            params.sortField,
            params.sortOrder,
        ],
        queryFn: () =>
            getPenjualan(params),

        placeholderData: (prev) => prev,
    });
};