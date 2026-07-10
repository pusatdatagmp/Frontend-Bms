import { useQuery } from "@tanstack/react-query";
import {
    getStokBasah,
    StokBasahParams,
} from "@/services/stok-basah/stokBasahService";

export const useStokBasah = (
    params: StokBasahParams
) => {
    return useQuery({
        queryKey: [
            "stok-basah",
            params,
        ],
        queryFn: () =>
            getStokBasah(params),
    });
};