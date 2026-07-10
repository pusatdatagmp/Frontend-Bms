import { useQuery } from "@tanstack/react-query";
import {
    getOrderPenawaran,
    type OrderPenawaranParams,
} from "@/services/order-penawaran/orderPenawaranService";


export type ProdukOption = {
    id: number;
    nama: string;
    satuan: string;
};

export type KategoriOption = {
    id: number;
    nama_satuan: string;
}; 

export const useOrderPenawaran = (
    params: OrderPenawaranParams
) => {
    return useQuery({
        queryKey: [
            "order-penawaran",
            params.page,
            params.perPage,
            params.search,
            params.sortField,
            params.sortOrder,
        ],
        queryFn: () =>
            getOrderPenawaran(params),

        placeholderData: (prev) => prev,
    });
};