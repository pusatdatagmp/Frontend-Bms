import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createSppg,
    updateSppg,
    deleteSppg,
    type SppgPayload,
} from "@/services/master/sppgService";

export const useCreateSppg = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createSppg,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["sppg"],
            });
        },
    });
};

export const useUpdateSppg = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: SppgPayload;
        }) => updateSppg(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["sppg"],
            });
        },
    });
};

export const useDeleteSppg = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteSppg,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["sppg"],
            });
        },
    });
};