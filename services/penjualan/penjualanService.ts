import api from "@/lib/api";

export const getPenjualan = async ({
    page,
    search,
    sortField,
    sortOrder,
}: {
    page: number;
    search: string;
    sortField: string;
    sortOrder: string;
}) => {
    const response = await api.get(
        "/penjualan",
        {
            params: {
                search:
                    search || undefined,
                sort_field: sortField,
                sort_order: sortOrder,
                page,
                per_page: 10,
            },
        }
    );

    return response.data;
};