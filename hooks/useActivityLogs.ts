import { useQuery } from "@tanstack/react-query";
import { getActivityLogs } from "@/services/activityLogService";

export const useActivityLogs = (
    page: number,
    search: string,
    sortField: string,
    sortOrder: string
) => {
    return useQuery({
        queryKey: [
            "activityLogs",
            page,
            search,
            sortField,
            sortOrder,
        ],
        queryFn: () =>
            getActivityLogs({
                page,
                search,
                sortField,
                sortOrder,
            }),
    });
};