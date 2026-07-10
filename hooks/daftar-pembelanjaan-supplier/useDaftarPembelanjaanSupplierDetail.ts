import { useQuery } from "@tanstack/react-query";

import {
    getDaftarPembelanjaanSupplierDetail,
    type DaftarPembelanjaanSupplierDetailParams,
} from "@/services/daftar-pembelanjaan-supplier/daftarPembelanjaanSupplierService";

export const useDaftarPembelanjaanSupplierDetail = (
    id: number,
    params: DaftarPembelanjaanSupplierDetailParams
) => {
    return useQuery({
        queryKey: [
            "daftar-pembelanjaan-supplier-detail",
            id,
            params,
        ],
        queryFn: () =>
            getDaftarPembelanjaanSupplierDetail(
                id,
                params
            ),
        enabled:
            !Number.isNaN(id) &&
            id > 0,
    });
};