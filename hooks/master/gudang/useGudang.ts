import { useQuery } from "@tanstack/react-query";

import {
    getGudang,
    type GudangParams,
} from "@/services/master/gudangService";

export const useGudang = (
    params: GudangParams
) => {
    return useQuery({
        queryKey: [
            "gudang",
            params.search,
            params.sortField,
            params.sortOrder,
            params.page,
            params.perPage,
        ],
        queryFn: () => getGudang(params),
        placeholderData: (previousData) =>
            previousData,
    });
};