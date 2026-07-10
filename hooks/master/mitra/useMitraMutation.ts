import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createMitra,
    updateMitra,
    deleteMitra,
    type MitraPayload,
} from "@/services/master/mitraService";

export const useCreateMitra = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: MitraPayload) =>
            createMitra(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["mitra"],
            });
        },
    });
};

export const useUpdateMitra = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: MitraPayload;
        }) =>
            updateMitra(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["mitra"],
            });
        },
    });
};

export const useDeleteMitra = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            deleteMitra(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["mitra"],
            });
        },
    });
};