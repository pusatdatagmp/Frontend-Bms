import { useQuery } from "@tanstack/react-query";

import {
    getInvoiceDetail,
    getInvoiceMasterOptions,
    getInvoicePenjualan,
    type InvoicePenjualanParams,
} from "@/services/invoice-penjualan/invoicePenjualanService";

export const useInvoicePenjualan = (
    params: InvoicePenjualanParams
) => {
    return useQuery({
        queryKey: [
            "invoice-penjualan",
            params.page,
            params.search,
            params.sortField,
            params.sortOrder,
        ],

        queryFn: () =>
            getInvoicePenjualan(params),

        placeholderData: (prev) => prev,
    });
};

// Master Options Bank Rekening
export const useInvoiceMasterOptions =
    (enabled: boolean) => {
        return useQuery({
            queryKey: [
                "invoice-master-options",
            ],

            queryFn:
                getInvoiceMasterOptions,

            enabled,

            staleTime: Infinity,
        });
    };

// Detail Invoice Penjualan
export const useInvoiceDetail =
    (
        id: number | null
    ) => {
        return useQuery({
            queryKey: [
                "invoice-detail",
                id,
            ],

            queryFn: () =>
                getInvoiceDetail(
                    id as number
                ),

            enabled: !!id,
        });
    };