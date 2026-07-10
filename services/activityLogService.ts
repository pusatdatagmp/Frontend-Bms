import api from "@/lib/api";

export const getActivityLogs = async (params: {
    page: number;
    search: string;
    sortField: string;
    sortOrder: string;
}) => {
    const response = await api.get("/activity-logs", {
        params: {
            page: params.page,
            search: params.search,
            sort_field: params.sortField,
            sort_order: params.sortOrder,
            per_page: 10,
        },
    });

    return response.data;
};