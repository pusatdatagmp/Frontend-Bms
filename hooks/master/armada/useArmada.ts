import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createArmada,
    deleteArmada,
    getArmada,
    updateArmada,
    type ArmadaForm,
    type ArmadaParams,
} from "@/services/master/armadaService";

export const useArmada = (
    params: ArmadaParams
) => {
    return useQuery({
        queryKey: [
            "armada",
            params,
        ],
        queryFn: () =>
            getArmada(params),
        placeholderData: (prev) => prev,
    });
};

export const useCreateArmada = () => {
    const queryClient =
        useQueryClient();

    return useMutation({
        mutationFn: (
            payload: ArmadaForm
        ) => createArmada(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["armada"],
            });
        },
    });
};

export const useUpdateArmada = () => {
    const queryClient =
        useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: ArmadaForm;
        }) =>
            updateArmada(
                id,
                payload
            ),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["armada"],
            });
        },
    });
};

export const useDeleteArmada = () => {
    const queryClient =
        useQueryClient();

    return useMutation({
        mutationFn: (
            id: number
        ) => deleteArmada(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["armada"],
            });
        },
    });
};