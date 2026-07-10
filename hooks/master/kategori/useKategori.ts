import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createKategori,
    deleteKategori,
    getKategori,
    updateKategori,
    type KategoriForm,
    type KategoriParams,
} from "@/services/master/kategoriService";

export const useKategori = (
    params: KategoriParams
) => {
    return useQuery({
        queryKey: [
            "kategori",
            params,
        ],
        queryFn: () =>
            getKategori(params),
        placeholderData: (prev) => prev,
    });
};

export const useCreateKategori =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                payload: KategoriForm
            ) =>
                createKategori(
                    payload
                ),

            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: [
                        "kategori",
                    ],
                });
            },
        });
    };

export const useUpdateKategori =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: ({
                id,
                payload,
            }: {
                id: number;
                payload: KategoriForm;
            }) =>
                updateKategori(
                    id,
                    payload
                ),

            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: [
                        "kategori",
                    ],
                });
            },
        });
    };

export const useDeleteKategori =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                id: number
            ) =>
                deleteKategori(
                    id
                ),

            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: [
                        "kategori",
                    ],
                });
            },
        });
    };