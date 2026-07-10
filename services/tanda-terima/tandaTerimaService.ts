import api from "@/lib/api";

export type TandaTerimaParams = {
    page?: number;
    perPage?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
};

export const getTandaTerima = async (
    params: TandaTerimaParams
) => {
    const response = await api.get(
        "/tanda-terima",
        {
            params: {
                page: params.page,
                per_page: params.perPage,
                search: params.search,
                sort_field:
                    params.sortField === "sppg" ||
                        params.sortField === "driver"
                        ? "tanggal"
                        : params.sortField,
                sort_order: params.sortOrder,
            },
        }
    );

    return response.data;
};

export const createTandaTerima = async (
    payload: {
        tanggal: string;
    }
) => {
    return api.post(
        "/tanda-terima",
        payload
    );
};

export const deleteTandaTerima = async (
    id: number
) => {
    return api.delete(
        `/tanda-terima/${id}`
    );
};