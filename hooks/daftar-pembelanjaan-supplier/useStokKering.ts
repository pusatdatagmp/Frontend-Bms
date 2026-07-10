import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

type Params = {
    page?: number;
    perPage?: number;
};

export const useStokKering = ({
    page = 1,
    perPage = 100,
}: Params) => {
    return useQuery({
        queryKey: ["stok-kering", page, perPage],
        queryFn: async () => {
            const response = await api.get("/stok-kering", {
                params: {
                    page,
                    per_page: perPage,
                },
            });

            return response.data;
        },
    });
};