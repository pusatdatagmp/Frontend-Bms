import api from "@/lib/api";
import type {
    ApiListResponse,
    OrderPenawaranItem,
    OrderPenawaran,
    ProdukOption,
    KategoriOption,
    SppgOption,
} from "@/lib/transaksiPembelian";


export type OrderPenawaranParams = {
    page?: number;
    perPage?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
};

export const getOrderPenawaran = async (
    params: OrderPenawaranParams
): Promise<ApiListResponse<OrderPenawaran>> => {
    const { data } = await api.get<
        ApiListResponse<OrderPenawaran>
    >("/order-penawaran", {
        params: {
            search: params.search || undefined,
            sort_field: params.sortField,
            sort_order: params.sortOrder,
            page: params.page,
            per_page: params.perPage,
        },
    });

    return data;
};

export const getOrderPenawaranOptions =
    async (): Promise<SppgOption[]> => {
        const response = await api.get<ApiListResponse<SppgOption>>(
            "/sppg",
            {
                params: {
                    per_page: 100,
                },
            }
        );

        return response.data.data ?? [];
    };

export const createOrderPenawaran =
    async (payload: {
        tanggal_pesan: string;
        tanggal_dikirim?: string | null;
        nama_pembeli: string;
        keterangan?: string | null;
    }) => {
        return api.post(
            "/order-penawaran",
            payload
        );
    };

export const updateOrderPenawaran =
    async (
        id: number,
        payload: {
            tanggal_pesan: string;
            tanggal_dikirim?: string | null;
            nama_pembeli: string;
            keterangan?: string | null;
        }
    ) => {
        return api.put(
            `/order-penawaran/${id}`,
            payload
        );
    };

export const deleteOrderPenawaran =
    async (id: number) => {
        return api.delete(
            `/order-penawaran/${id}`
        );
    };

// Detail Order Penawaran
export const getOrderPenawaranDetail =
    async (id: number) => {
        const response =
            await api.get(
                `/order-penawaran/${id}`
            );

        return response.data.data;
    };

// Get Item options for Order Penawaran
export const getOrderPenawaranItems = async (
    id: number,
    params: any
): Promise<ApiListResponse<OrderPenawaranItem>> => {
    const { data } = await api.get<
        ApiListResponse<OrderPenawaranItem>
    >(`/order-penawaran/${id}/items`, {
        params,
    });

    return data;
};


// Get Options
export const getOrderPenawaranItemOptions = async (): Promise<{
    produk: ProdukOption[];
    kategori: KategoriOption[];
}> => {
    const [
        produkResponse,
        kategoriResponse,
    ] = await Promise.all([
        api.get("/produk", {
            params: { per_page: 100 },
        }),
        api.get("/kategori", {
            params: { per_page: 100 },
        }),
    ]);

    return {
        produk: produkResponse.data.data ?? [],
        kategori: kategoriResponse.data.data ?? [],
    };
};