import { useQuery } from "@tanstack/react-query";

import {
    getProduk,
    type ProdukParams,
} from "@/services/master/produkService";

export const useProduk = (
    params: ProdukParams
) => {
    return useQuery({
        queryKey: [
            "produk",
            params.search,
            params.sortField,
            params.sortOrder,
            params.page,
            params.perPage,
        ],
        queryFn: () => getProduk(params),
        placeholderData: (previousData) =>
            previousData,
    });
};