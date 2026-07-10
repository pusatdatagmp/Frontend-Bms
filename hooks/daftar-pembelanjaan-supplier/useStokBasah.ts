import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

type Params = {
    page?: number;
    perPage?: number;
};

export const useStokBasah = ({
    page = 1,
    perPage = 100,
}: Params) => {
    return useQuery({
        queryKey: ["stok-basah", page, perPage],
        queryFn: async () => {
            const response = await api.get("/stok-basah", {
                params: {
                    page,
                    per_page: perPage,
                },
            });

            return response.data;
        },
    });
};