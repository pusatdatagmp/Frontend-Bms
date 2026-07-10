import { useQuery } from "@tanstack/react-query";
import {
    getDaftarPembelanjaan,
    getDaftarPembelanjaanDetail,
    getDaftarPembelanjaanItems,
    getSupplierOptions,
    getWarehouseStocks,
    type DaftarPembelanjaanParams,
} from "@/services/daftar-pembelanjaan/daftarPembelanjaanService";

export const useDaftarPembelanjaan =
    (
        params: DaftarPembelanjaanParams
    ) => {
        return useQuery({
            queryKey: [
                "daftar-pembelanjaan",
                params.page,
                params.perPage,
                params.search,
                params.sortField,
                params.sortOrder,
            ],

            queryFn: () =>
                getDaftarPembelanjaan(
                    params
                ),

            placeholderData:
                (prev) => prev,
        });
    };

// Detail daftar pembelanjaan
export const useDaftarPembelanjaanDetail = (
    id: number
) => {
    return useQuery({
        queryKey: [
            "daftar-pembelanjaan-detail",
            id,
        ],
        queryFn: () =>
            getDaftarPembelanjaanDetail(id),
        enabled: !!id,
    });
};

// Items daftar pembelanjaan
export const useDaftarPembelanjaanItems = (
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
            "daftar-pembelanjaan-items",
            id,
            params,
        ],
        queryFn: () =>
            getDaftarPembelanjaanItems(
                id,
                params
            ),
        enabled: !!id,
    });
};

// Supplier options
export const useSupplierOptions = (
    enabled: boolean
) => {
    return useQuery({
        queryKey: [
            "supplier-options",
        ],
        queryFn:
            getSupplierOptions,
        enabled,
        staleTime: Infinity,
    });
};

// Warehouse stock
export const useWarehouseStocks = () => {
    return useQuery({
        queryKey: [
            "warehouse-stocks",
        ],
        queryFn:
            getWarehouseStocks,
        staleTime: 1000 * 60 * 5,
    });
};