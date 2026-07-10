import api from "@/lib/api";

export type DaftarPembelanjaanSupplierParams = {
    page?: number;
    per_page?: number;
    search?: string;
    sort_field?: string;
    sort_order?: string;
};

export interface DaftarPembelanjaanSupplierDetailParams {
    supplierId?: number | null;
    page?: number;
    perPage?: number;
}

export const getDaftarPembelanjaanSupplier = async (
    params: DaftarPembelanjaanSupplierParams
) => {
    const response = await api.get(
        "/daftar-pembelanjaan-supplier",
        {
            params,
        }
    );

    return response.data;
};

// Detail
export async function getDaftarPembelanjaanSupplierDetail(
    id: number,
    params: DaftarPembelanjaanSupplierDetailParams
) {
    const response = await api.get(
        `/daftar-pembelanjaan-supplier/${id}`,
        {
            params: {
                supplier_id: params.supplierId || undefined,
                page: params.page,
                per_page: params.perPage,
            },
        }
    );

    return response.data.data;
}