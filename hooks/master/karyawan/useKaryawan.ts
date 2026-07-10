import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createKaryawan,
    deleteKaryawan,
    getKaryawan,
    updateKaryawan,
    type KaryawanForm,
    type KaryawanParams,
} from "@/services/master/karyawanService";

export const useKaryawan = (
    params: KaryawanParams
) => {
    return useQuery({
        queryKey: [
            "karyawan",
            params,
        ],
        queryFn: () =>
            getKaryawan(params),
        placeholderData: (
            previousData
        ) => previousData,
    });
};

export const useCreateKaryawan =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                payload: KaryawanForm
            ) =>
                createKaryawan(
                    payload
                ),

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "karyawan",
                        ],
                    }
                );
            },
        });
    };

export const useUpdateKaryawan =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: ({
                id,
                payload,
            }: {
                id: number;
                payload: KaryawanForm;
            }) =>
                updateKaryawan(
                    id,
                    payload
                ),

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "karyawan",
                        ],
                    }
                );
            },
        });
    };

export const useDeleteKaryawan =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                id: number
            ) =>
                deleteKaryawan(
                    id
                ),

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "karyawan",
                        ],
                    }
                );
            },
        });
    };