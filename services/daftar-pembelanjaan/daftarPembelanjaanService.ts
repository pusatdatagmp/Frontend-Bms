import api from "@/lib/api";
import type {
    ApiDetailResponse,
    ApiListResponse,
    DaftarPembelanjaan,
    DaftarPembelanjaanItem,
    SupplierOption,
} from "@/lib/transaksiPembelian";

export type DaftarPembelanjaanParams = {
    page?: number;
    perPage?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
};

export type WarehouseStockItem = {
    nama_barang: string;
    qty: number | string;
    satuan_terkecil: string;
};

export const getDaftarPembelanjaan = async (
    params: DaftarPembelanjaanParams
): Promise<ApiListResponse<DaftarPembelanjaan>> => {
    const { data } =
        await api.get<ApiListResponse<DaftarPembelanjaan>>(
            "/daftar-pembelanjaan",
            {
                params: {
                    search: params.search || undefined,
                    sort_field: params.sortField,
                    sort_order: params.sortOrder,
                    page: params.page,
                    per_page: params.perPage,
                },
            }
        );

    return data;
};

export const createDaftarPembelanjaan = async (
    tanggal_pesan: string
) => {
    return api.post("/daftar-pembelanjaan", {
        tanggal_pesan,
    });
};

export const getDaftarPembelanjaanDetail = async (
    id: number
): Promise<DaftarPembelanjaan> => {
    const { data } =
        await api.get<ApiDetailResponse<DaftarPembelanjaan>>(
            `/daftar-pembelanjaan/${id}`
        );

    return data.data;
};

export const getDaftarPembelanjaanItems = async (
    id: number,
    params: {
        search?: string;
        sort_field?: string;
        sort_order?: string;
        page?: number;
        per_page?: number;
    }
): Promise<ApiListResponse<DaftarPembelanjaanItem>> => {
    const { data } =
        await api.get<ApiListResponse<DaftarPembelanjaanItem>>(
            `/daftar-pembelanjaan/${id}/items`,
            {
                params,
            }
        );

    return data;
};

export const getSupplierOptions = async (): Promise<
    SupplierOption[]
> => {
    const { data } =
        await api.get<ApiListResponse<SupplierOption>>(
            "/supplier",
            {
                params: {
                    per_page: 100,
                },
            }
        );

    return data.data ?? [];
};

export const getWarehouseStocks = async (): Promise<
    WarehouseStockItem[]
> => {
    const [
        stokKering,
        stokBasah,
    ] = await Promise.all([
        api.get<ApiListResponse<WarehouseStockItem>>(
            "/stok-kering",
            {
                params: {
                    per_page: 100,
                },
            }
        ),
        api.get<ApiListResponse<WarehouseStockItem>>(
            "/stok-basah",
            {
                params: {
                    per_page: 100,
                },
            }
        ),
    ]);

    return [
        ...(stokKering.data.data ?? []),
        ...(stokBasah.data.data ?? []),
    ];
};

export const updateDaftarPembelanjaanItem = async (
    daftarPembelanjaanId: number,
    itemId: number,
    payload: Partial<DaftarPembelanjaanItem>
) => {
    return api.put(
        `/daftar-pembelanjaan/${daftarPembelanjaanId}/items/${itemId}`,
        payload
    );
};