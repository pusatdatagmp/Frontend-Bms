import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createUser,
    deleteUser,
    getUsers,
    updateUser,
} from "@/services/settings/settingsService";

export const useUsers =
    () => {
        return useQuery({
            queryKey: [
                "users",
            ],
            queryFn:
                getUsers,
        });
    };

export const useCreateUser =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                createUser,

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "users",
                        ],
                    }
                );
            },
        });
    };

export const useUpdateUser =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: ({
                id,
                payload,
            }: {
                id: number;
                payload: unknown;
            }) =>
                updateUser(
                    id,
                    payload
                ),

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "users",
                        ],
                    }
                );
            },
        });
    };

export const useDeleteUser =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                deleteUser,

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "users",
                        ],
                    }
                );
            },
        });
    };