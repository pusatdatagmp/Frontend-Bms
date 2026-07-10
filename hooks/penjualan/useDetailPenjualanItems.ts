import { useQuery } from "@tanstack/react-query";
import { getDetailPenjualanItems } from "@/services/penjualan/detailPenjualanService";

type Params = {
    page: number;
    perPage: number;
    search: string;
    sortField: string;
    sortOrder: "asc" | "desc";
};

export const useDetailPenjualanItems = (
    id: number,
    params: Params
) => {
    return useQuery({
        queryKey: [
            "detail-penjualan-items",
            id,
            params.page,
            params.perPage,
            params.search,
            params.sortField,
            params.sortOrder,
        ],
        queryFn: () => getDetailPenjualanItems(id, params),
        enabled: !!id,
        placeholderData: (prev) => prev,
    });
};