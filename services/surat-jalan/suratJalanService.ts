import api from "@/lib/api";

export type SuratJalanParams = {
    page?: number;
    perPage?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
};

export const getSuratJalan = async (
    params: SuratJalanParams
) => {
    const response = await api.get(
        "/surat-jalan",
        {
            params: {
                page: params.page,
                per_page: params.perPage,
                search: params.search,
                sort_field: params.sortField,
                sort_order: params.sortOrder,
            },
        }
    );

    return response.data;
};

export const getSuratJalanDetail = async (
    id: number
) => {
    const response = await api.get(
        `/surat-jalan/${id}`
    );

    return response.data.data;
};

export const getSuratJalanItems = async (
    id: number,
    params: {
        search?: string;
        sort_field?: string;
        sort_order?: string;
        page?: number;
        per_page?: number;
    }
) => {
    const response = await api.get(
        `/surat-jalan/${id}/items`,
        { params }
    );

    return response.data;
};

export const updateSuratJalanItem =
    async (
        suratJalanId: number,
        itemId: number,
        payload: {
            penjualan_item_id: number;
            keterangan?: string | null;
        }
    ) => {
        return api.put(
            `/surat-jalan/${suratJalanId}/items/${itemId}`,
            payload
        );
    };