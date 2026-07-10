import { useQuery } from "@tanstack/react-query";
import { getSuratJalanItems } from "@/services/surat-jalan/suratJalanService";


export const useSuratJalanItems = (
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
            "surat-jalan-items",
            id,
            params,
        ],
        queryFn: () =>
            getSuratJalanItems(
                id,
                params
            ),
        enabled: !!id,
    });
};