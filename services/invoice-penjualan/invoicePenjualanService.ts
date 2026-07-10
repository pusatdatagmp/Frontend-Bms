import api from "@/lib/api";

export type InvoicePenjualanParams = {
    page?: number;
    perPage?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
};

export const getInvoicePenjualan = async (
    params: InvoicePenjualanParams
) => {
    const response = await api.get(
        "/invoice-penjualan",
        {
            params: {
                search: params.search || undefined,
                sort_field:
                    params.sortField === "tanggal_kirim" ||
                        params.sortField === "no_po" ||
                        params.sortField === "sppg" ||
                        params.sortField === "alamat" ||
                        params.sortField === "no_hp"
                        ? "tanggal_invoice"
                        : params.sortField,
                sort_order: params.sortOrder,
                page: params.page,
                per_page: params.perPage,
            },
        }
    );

    return response.data;
};

// Mater Options Bank Rekening
export const getInvoiceMasterOptions =
    async () => {
        const response =
            await api.get(
                "/invoice-penjualan/opsi-bank-rekening"
            );

        return response.data.data ?? [];
    };

// Detail Invoice Penjualan
export const getInvoiceDetail =
    async (id: number) => {
        const response =
            await api.get(
                `/invoice-penjualan/${id}`
            );

        return response.data.data;
    };


// Export Template
export const exportInvoiceTemplate = async (
    id: number,
    templateId: number
) => {
    const response = await api.get(
        `/invoice-penjualan/${id}/export-template`,
        {
            params: {
                template_id: templateId,
            },
            responseType: "blob",
        }
    );

    return response.data;
};