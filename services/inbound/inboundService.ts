import api from "@/lib/api";

export interface InboundParams {
    search?: string;
    sort_field?: string;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
}

export const getInbounds = async (params: InboundParams) => {
    const response = await api.get("/inbound", {
        params,
    });

    return response.data;
};

export const createInbound = async (data: any) => {
    const response = await api.post("/inbound", data);

    return response.data;
};

export const updateInbound = async (
    id: number,
    data: any
) => {
    const response = await api.put(
        `/inbound/${id}`,
        data
    );

    return response.data;
};

export const deleteInbound = async (
    id: number
) => {
    const response = await api.delete(
        `/inbound/${id}`
    );

    return response.data;
};

export const getInboundFormOptions =
    async () => {
        const [
            supplierRes,
            gudangRes,
            produkRes,
        ] = await Promise.all([
            api.get("/supplier", {
                params: {
                    per_page: 100,
                },
            }),
            api.get("/gudang", {
                params: {
                    per_page: 100,
                },
            }),
            api.get("/produk", {
                params: {
                    per_page: 100,
                },
            }),
        ]);

        return {
            suppliers:
                supplierRes.data.data ?? [],
            gudangs:
                gudangRes.data.data ?? [],
            produks:
                produkRes.data.data ?? [],
        };
    };