import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getProfile,
    updateProfile,
} from "@/services/settings/settingsService";

export const useProfile =
    () => {
        return useQuery({
            queryKey: [
                "profile",
            ],
            queryFn:
                getProfile,
        });
    };

export const useUpdateProfile =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                updateProfile,

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "profile",
                        ],
                    }
                );
            },
        });
    };