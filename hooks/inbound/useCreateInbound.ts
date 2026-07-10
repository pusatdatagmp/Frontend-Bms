import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { createInbound } from "@/services/inbound/inboundService";

export const useCreateInbound =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                createInbound,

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