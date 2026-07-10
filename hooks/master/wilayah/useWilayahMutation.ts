import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    createWilayah,
    updateWilayah,
    deleteWilayah,
    type WilayahPayload,
} from "@/services/master/wilayahService";

export const useCreateWilayah = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: WilayahPayload) =>
            createWilayah(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wilayah"],
            });
        },
    });
};

export const useUpdateWilayah = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: WilayahPayload;
        }) =>
            updateWilayah(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wilayah"],
            });
        },
    });
};

export const useDeleteWilayah = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            deleteWilayah(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wilayah"],
            });
        },
    });
};