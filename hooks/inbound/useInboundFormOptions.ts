import { useQuery } from "@tanstack/react-query";

import { getInboundFormOptions } from "@/services/inbound/inboundService";

export const useInboundFormOptions =
    (enabled = true) => {
        return useQuery({
            queryKey: [
                "inbound-form-options",
            ],
            queryFn:
                getInboundFormOptions,
            enabled,
            staleTime:
                1000 * 60 * 10,
        });
    };