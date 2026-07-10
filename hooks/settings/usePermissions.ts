import { useQuery } from "@tanstack/react-query";

import { getPermissions } from "@/services/settings/settingsService";

export const usePermissions =
    () => {
        return useQuery({
            queryKey: [
                "permissions",
            ],
            queryFn:
                getPermissions,
            staleTime:
                1000 * 60 * 30,
        });
    };