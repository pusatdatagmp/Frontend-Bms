import { useQuery } from "@tanstack/react-query";
import {
    getWilayah,
    type WilayahParams,
} from "@/services/master/wilayahService";

export const useWilayah = (
    params: WilayahParams
) => {
    return useQuery({
        queryKey: [
            "wilayah",
            params.search,
            params.sortField,
            params.sortOrder,
            params.page,
            params.perPage,
        ],
        queryFn: () => getWilayah(params),
        placeholderData: (previousData) =>
            previousData,
    });
};