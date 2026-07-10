import api from "@/lib/api";
import type { ApiListResponse } from "@/lib/transaksiPembelian";

export type Armada = {
    id: number;
    nama_unit: string;
    no_pol: string;
    jenis_kendaraan: string;
};

export type ArmadaParams = {
    search?: string;
    sort_field?: keyof Armada;
    sort_order?: "asc" | "desc";
    page?: number;
    per_page?: number;
};

export type ArmadaForm = Omit<Armada, "id">;

export const getArmada = async (
    params: ArmadaParams
): Promise<ApiListResponse<Armada>> => {
    const { data } = await api.get<ApiListResponse<Armada>>(
        "/armada",
        {
            params,
        }
    );

    return data;
};

export const createArmada = async (
    payload: ArmadaForm
) => {
    const { data } = await api.post(
        "/armada",
        payload
    );

    return data;
};

export const updateArmada = async (
    id: number,
    payload: ArmadaForm
) => {
    const { data } = await api.put(
        `/armada/${id}`,
        payload
    );

    return data;
};

export const deleteArmada = async (
    id: number
) => {
    const { data } = await api.delete(
        `/armada/${id}`
    );

    return data;
};