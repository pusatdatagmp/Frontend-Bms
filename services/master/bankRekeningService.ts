import api from "@/lib/api";
import type { ApiListResponse } from "@/lib/transaksiPembelian";

export type BankRekening = {
    id: number;
    nama_bank: string;
    no_rek: string;
    atas_nama: string;
    cabang: string;
};

export type BankRekeningForm = Omit<
    BankRekening,
    "id"
>;

export type BankRekeningParams = {
    search?: string;
    sort_field?: keyof BankRekening;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
};

export const getBankRekening = async (
    params: BankRekeningParams
): Promise<ApiListResponse<BankRekening>> => {
    const { data } = await api.get<
        ApiListResponse<BankRekening>
    >("/bank-rekening", {
        params,
    });

    return data;
};

export const createBankRekening = async (
    payload: BankRekeningForm
) => {
    const { data } = await api.post(
        "/bank-rekening",
        payload
    );

    return data;
};

export const updateBankRekening = async (
    id: number,
    payload: BankRekeningForm
) => {
    const { data } = await api.put(
        `/bank-rekening/${id}`,
        payload
    );

    return data;
};

export const deleteBankRekening = async (
    id: number
) => {
    const { data } = await api.delete(
        `/bank-rekening/${id}`
    );

    return data;
};