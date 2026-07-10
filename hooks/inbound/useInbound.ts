import { useQuery } from "@tanstack/react-query";
import {
    getInbounds,
    InboundParams,
} from "@/services/inbound/inboundService";

export const useInbound = (
    params: InboundParams
) => {
    return useQuery({
        queryKey: [
            "inbound",
            params,
        ],
        queryFn: () =>
            getInbounds(params),

        placeholderData: (
            previousData
        ) => previousData,
    });
};