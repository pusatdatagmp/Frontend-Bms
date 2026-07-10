import { useQuery } from "@tanstack/react-query";
import { getSuratJalanOptions } from "@/services/surat-jalan/suratJalanOptionService.ts";

export const useSuratJalanOptions = (enabled: boolean) => {
    return useQuery({
        queryKey: ["surat-jalan-options"],
        queryFn: getSuratJalanOptions,
        enabled,
        staleTime: Infinity,
    });
};