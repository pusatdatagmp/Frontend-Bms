import { useQuery } from "@tanstack/react-query";
import {
    getSppg,
    type SppgParams,
} from "@/services/master/sppgService";

export const useSppg = (
    params: SppgParams
) => {
    return useQuery({
        queryKey: [
            "sppg",
            params.search,
            params.sortField,
            params.sortOrder,
            params.page,
            params.perPage,
        ],
        queryFn: () => getSppg(params),
        placeholderData: (previousData) =>
            previousData,
    });
};