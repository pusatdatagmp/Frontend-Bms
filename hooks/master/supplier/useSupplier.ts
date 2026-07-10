import { useQuery } from "@tanstack/react-query";
import {
    getSupplier,
    type SupplierParams,
} from "@/services/master/supplierService";

export const useSupplier = (
    params: SupplierParams
) => {
    return useQuery({
        queryKey: [
            "supplier",
            params.search,
            params.sortField,
            params.sortOrder,
            params.page,
            params.perPage,
        ],
        queryFn: () => getSupplier(params),
        placeholderData: (previousData) =>
            previousData,
    });
};