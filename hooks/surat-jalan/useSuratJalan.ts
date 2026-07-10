import { useQuery } from "@tanstack/react-query";
import {
    getSuratJalan,
    type SuratJalanParams,
} from "@/services/surat-jalan/suratJalanService";

export const useSuratJalan = (
    params: SuratJalanParams
) => {
    return useQuery({
        queryKey: [
            "surat-jalan",
            params.page,
            params.search,
            params.sortField,
            params.sortOrder,
        ],

        queryFn: () => getSuratJalan(params),

        placeholderData: (prev) => prev,
    });
};