import api from "@/lib/api";

export const getDetailPenjualan = async (id: number) => {
    const response = await api.get(`/penjualan/${id}`);
    return response.data;
};

export const getDetailPenjualanItems = async (
    id: number,
    params: {
        page: number;
        perPage: number;
        search: string;
        sortField: string;
        sortOrder: "asc" | "desc";
    }
) => {
    const response = await api.get(`/penjualan/${id}/items`, {
        params: {
            page: params.page,
            per_page: params.perPage,
            search: params.search,
            sort_field: params.sortField,
            sort_order: params.sortOrder,
        },
    });

    return response.data;
};