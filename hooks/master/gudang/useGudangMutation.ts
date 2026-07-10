import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createGudang,
    updateGudang,
    deleteGudang,
    type GudangPayload,
} from "@/services/master/gudangService";

export const useCreateGudang = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: GudangPayload) =>
            createGudang(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["gudang"],
            });
        },
    });
};

export const useUpdateGudang = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: GudangPayload;
        }) =>
            updateGudang(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["gudang"],
            });
        },
    });
};

export const useDeleteGudang = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            deleteGudang(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["gudang"],
            });
        },
    });
};