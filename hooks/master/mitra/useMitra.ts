import { useQuery } from "@tanstack/react-query";
import {
    getMitra,
    type MitraParams,
} from "@/services/master/mitraService";

export const useMitra = (
    params: MitraParams
) => {
    return useQuery({
        queryKey: [
            "mitra",
            params.search,
            params.sortField,
            params.sortOrder,
            params.page,
            params.perPage,
        ],
        queryFn: () => getMitra(params),
        placeholderData: (previousData) =>
            previousData,
    });
};