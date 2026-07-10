import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { deleteInbound } from "@/services/inbound/inboundService";

export const useDeleteInbound =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                deleteInbound,

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "inbound",
                        ],
                    }
                );
            },
        });
    };