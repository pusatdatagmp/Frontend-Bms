import { useQuery } from "@tanstack/react-query";
import { getSuratJalanDetail } from "@/services/surat-jalan/suratJalanService";

export const useSuratJalanDetail = (
    id: number
) => {
    return useQuery({
        queryKey: [
            "surat-jalan-detail",
            id,
        ],
        queryFn: () =>
            getSuratJalanDetail(id),
        enabled: !!id,
    });
};