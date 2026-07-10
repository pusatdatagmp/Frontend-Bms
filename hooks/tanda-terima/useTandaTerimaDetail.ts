import { useQuery } from "@tanstack/react-query";
import { getTandaTerimaDetail } from "@/services/tanda-terima/tandaTerimaDetailService";

export const useTandaTerimaDetail = (
    id: number
) => {
    return useQuery({
        queryKey: [
            "tanda-terima-detail",
            id,
        ],
        queryFn: () =>
            getTandaTerimaDetail(id),
        enabled: !!id,
    });
};