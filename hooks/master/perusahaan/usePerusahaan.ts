import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createPerusahaan,
    deletePerusahaan,
    getPerusahaan,
    updatePerusahaan,
    type PerusahaanParams,
} from "@/services/master/perusahaanService";

export const usePerusahaan = (
    params: PerusahaanParams
) => {
    return useQuery({
        queryKey: [
            "perusahaan",
            params,
        ],
        queryFn: () =>
            getPerusahaan(params),
        placeholderData: (prev) => prev,
    });
};

export const useCreatePerusahaan =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                formData: FormData
            ) =>
                createPerusahaan(
                    formData
                ),

            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: [
                        "perusahaan",
                    ],
                });
            },
        });
    };

export const useUpdatePerusahaan =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: ({
                id,
                formData,
            }: {
                id: number;
                formData: FormData;
            }) =>
                updatePerusahaan(
                    id,
                    formData
                ),

            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: [
                        "perusahaan",
                    ],
                });
            },
        });
    };

export const useDeletePerusahaan =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                id: number
            ) =>
                deletePerusahaan(
                    id
                ),

            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: [
                        "perusahaan",
                    ],
                });
            },
        });
    };