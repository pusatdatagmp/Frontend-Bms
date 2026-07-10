import api from "@/lib/api";

export const getProfile = async () => {
    const { data } = await api.get(
        "/auth/me"
    );

    return data;
};

export const updateProfile = async (
    payload: {
        nama: string;
        email: string;
        password?: string;
        password_confirmation?: string;
    }
) => {
    const { data } = await api.put(
        "/auth/profile",
        payload
    );

    return data;
};

export const getPermissions =
    async () => {
        const { data } =
            await api.get(
                "/permissions"
            );

        return data;
    };

export const getUsers =
    async () => {
        const { data } =
            await api.get(
                "/users",
                {
                    params: {
                        per_page: 100,
                        sort_field: "id",
                        sort_order: "desc",
                    },
                }
            );

        return data;
    };

export const createUser =
    async (
        payload: unknown
    ) => {
        const { data } =
            await api.post(
                "/users",
                payload
            );

        return data;
    };

export const updateUser =
    async (
        id: number,
        payload: unknown
    ) => {
        const { data } =
            await api.put(
                `/users/${id}`,
                payload
            );

        return data;
    };

export const deleteUser =
    async (
        id: number
    ) => {
        const { data } =
            await api.delete(
                `/users/${id}`
            );

        return data;
    };