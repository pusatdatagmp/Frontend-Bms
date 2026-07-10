import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createProduk,
    updateProduk,
    deleteProduk,
    type ProdukPayload,
} from "@/services/master/produkService";

export const useCreateProduk = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ProdukPayload) =>
            createProduk(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["produk"],
            });
        },
    });
};

export const useUpdateProduk = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: ProdukPayload;
        }) => updateProduk(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["produk"],
            });
        },
    });
};

export const useDeleteProduk = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            deleteProduk(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["produk"],
            });
        },
    });
};