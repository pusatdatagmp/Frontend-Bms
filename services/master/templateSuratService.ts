import api from "@/lib/api";
import { ApiListResponse } from "@/lib/transaksiPembelian";

export type TemplateSurat = {
    id: number;
    nama_template: string;
    jenis_dokumen: string;
    is_default: boolean;
    file_name: string;
    file_path: string;
};

export type TemplateSuratParams = {
    search?: string;
    sort_field?: string;
    sort_order?: string;
    page?: number;
    per_page?: number;
    jenis_dokumen?: string;
};

export const getTemplateSurat = async (
    params: TemplateSuratParams
): Promise<ApiListResponse<TemplateSurat>> => {
    const { data } = await api.get(
        "/template-surat",
        {
            params,
        }
    );

    return data;
};

export const createTemplateSurat = async (
    formData: FormData
) => {
    const { data } = await api.post(
        "/template-surat",
        formData,
        {
            headers: {
                "Content-Type":
                    "multipart/form-data",
            },
        }
    );

    return data;
};

export const updateTemplateSurat = async ({
    id,
    formData,
}: {
    id: number;
    formData: FormData;
}) => {
    const { data } = await api.post(
        `/template-surat/${id}?_method=PUT`,
        formData,
        {
            headers: {
                "Content-Type":
                    "multipart/form-data",
            },
        }
    );

    return data;
};

export const deleteTemplateSurat = async (
    id: number
) => {
    const { data } = await api.delete(
        `/template-surat/${id}`
    );

    return data;
};