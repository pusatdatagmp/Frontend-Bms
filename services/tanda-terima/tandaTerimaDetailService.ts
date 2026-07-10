import api from "@/lib/api";

export const getTandaTerimaDetail = async (
    id: number
) => {
    const response = await api.get(
        `/tanda-terima/${id}`
    );

    return response.data.data;
};

export const getTandaTerimaItems = async (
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
        `/tanda-terima/${id}/items`,
        { params }
    );

    return response.data;
};

export const updateTandaTerimaItem =
    async (
        tandaTerimaId: number,
        itemId: number,
        payload: {
            penjualan_item_id: number | null;
            nama_barang?: string;
            qty?: number;
            satuan?: string | null;
            keterangan?: string | null;
        }
    ) => {
        return api.put(
            `/tanda-terima/${tandaTerimaId}/items/${itemId}`,
            payload
        );
    };