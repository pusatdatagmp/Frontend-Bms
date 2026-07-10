import { useQuery } from "@tanstack/react-query";

import {
    getTandaTerima,
    type TandaTerimaParams,
} from "@/services/tanda-terima/tandaTerimaService";

export const useTandaTerima = (
    params: TandaTerimaParams
) => {
    return useQuery({
        queryKey: [
            "tanda-terima",
            params.page,
            params.search,
            params.sortField,
            params.sortOrder,
        ],

        queryFn: () =>
            getTandaTerima(params),

        placeholderData: (
            previousData
        ) => previousData,
    });
};