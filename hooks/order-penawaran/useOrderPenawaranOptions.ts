import { useQuery } from "@tanstack/react-query";
import { getOrderPenawaranDetail, getOrderPenawaranItemOptions, getOrderPenawaranItems, getOrderPenawaranOptions } from "@/services/order-penawaran/orderPenawaranService";

export const useOrderPenawaranOptions =
    (enabled = true) => {
        return useQuery({
            queryKey: [
                "order-penawaran-options",
            ],
            queryFn:
                getOrderPenawaranOptions,
            enabled,
            staleTime: Infinity,
        });
    };

// Detail Order Penawaran
export const useOrderPenawaranDetail =
    (id: number) => {
        return useQuery({
            queryKey: [
                "order-penawaran-detail",
                id,
            ],
            queryFn: () =>
                getOrderPenawaranDetail(
                    id
                ),
            enabled: !!id,
        });
    };

// Items Order Penawaran
export const useOrderPenawaranItems =
    (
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
                "order-penawaran-items",
                id,
                params,
            ],

            queryFn: () =>
                getOrderPenawaranItems(
                    id,
                    params
                ),

            enabled: !!id,

            placeholderData:
                (prev) => prev,
        });
    };

// Options Order Penawaran
export const useOrderPenawaranItemOptions =
    (enabled: boolean) => {
        return useQuery({
            queryKey: [
                "order-penawaran-item-options",
            ],

            queryFn:
                getOrderPenawaranItemOptions,

            enabled,

            staleTime: Infinity,
        });
    };