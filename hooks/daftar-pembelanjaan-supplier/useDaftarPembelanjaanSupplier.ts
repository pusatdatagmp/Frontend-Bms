import { useQuery } from "@tanstack/react-query";
import {
    getDaftarPembelanjaanSupplier,
    type DaftarPembelanjaanSupplierParams,
} from "@/services/daftar-pembelanjaan-supplier/daftarPembelanjaanSupplierService";

export const useDaftarPembelanjaanSupplier = (
    params: DaftarPembelanjaanSupplierParams
) => {
    return useQuery({
        queryKey: [
            "daftar-pembelanjaan-supplier",
            params.page,
            params.per_page,
            params.search,
            params.sort_field,
            params.sort_order,
        ],

        queryFn: () =>
            getDaftarPembelanjaanSupplier(
                params
            ),

        placeholderData: (prev) => prev,
    });
};