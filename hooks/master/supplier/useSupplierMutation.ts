import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createSupplier,
    updateSupplier,
    deleteSupplier,
    type SupplierPayload,
} from "@/services/master/supplierService";

export const useCreateSupplier = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: SupplierPayload) =>
            createSupplier(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["supplier"],
            });
        },
    });
};

export const useUpdateSupplier = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: SupplierPayload;
        }) =>
            updateSupplier(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["supplier"],
            });
        },
    });
};

export const useDeleteSupplier = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            deleteSupplier(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["supplier"],
            });
        },
    });
};