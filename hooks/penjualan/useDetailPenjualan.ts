import { useQuery } from "@tanstack/react-query";
import { getDetailPenjualan } from "@/services/penjualan/detailPenjualanService";

export const useDetailPenjualan = (id: number) => {
    return useQuery({
        queryKey: ["detail-penjualan", id],
        queryFn: () => getDetailPenjualan(id),
        enabled: !!id,
    });
};