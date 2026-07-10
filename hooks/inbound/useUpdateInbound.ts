import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { updateInbound } from "@/services/inbound/inboundService";

interface Payload {
    id: number;
    data: any;
}

export const useUpdateInbound =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: ({
                id,
                data,
            }: Payload) =>
                updateInbound(
                    id,
                    data
                ),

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