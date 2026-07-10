import { useQuery } from "@tanstack/react-query";
import {
    getGudangOptions,
} from "@/services/laporan/laporanStokBarangService";

export const useGudangOptions = () => {
    return useQuery({
        queryKey: ["gudang-options"],
        queryFn: getGudangOptions,
        staleTime: 1000 * 60 * 10,
    });
};