import { useQueries } from "@tanstack/react-query";
import {
    getGudangOptions,
    getStokBasahOptions,
    getStokKeringOptions,
} from "@/services/retur/returService";

export const useReturOptions = () => {
    const results = useQueries({
        queries: [
            {
                queryKey: ["gudang-options"],
                queryFn: getGudangOptions,
                staleTime: 1000 * 60 * 10,
            },
            {
                queryKey: ["stok-kering-options"],
                queryFn: getStokKeringOptions,
                staleTime: 1000 * 60 * 10,
            },
            {
                queryKey: ["stok-basah-options"],
                queryFn: getStokBasahOptions,
                staleTime: 1000 * 60 * 10,
            },
        ],
    });

    return {
        gudangData: results[0].data ?? [],
        stokKeringData: results[1].data ?? [],
        stokBasahData: results[2].data ?? [],
        isLoading: results.some((q) => q.isPending),
    };
};