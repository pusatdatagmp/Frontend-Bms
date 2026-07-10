import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createBankRekening,
    deleteBankRekening,
    getBankRekening,
    updateBankRekening,
    type BankRekeningForm,
    type BankRekeningParams,
} from "@/services/master/bankRekeningService";

export const useBankRekening = (
    params: BankRekeningParams
) => {
    return useQuery({
        queryKey: [
            "bank-rekening",
            params,
        ],
        queryFn: () =>
            getBankRekening(params),
        placeholderData: (prev) => prev,
    });
};

export const useCreateBankRekening =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                payload: BankRekeningForm
            ) =>
                createBankRekening(
                    payload
                ),

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "bank-rekening",
                        ],
                    }
                );
            },
        });
    };

export const useUpdateBankRekening =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: ({
                id,
                payload,
            }: {
                id: number;
                payload: BankRekeningForm;
            }) =>
                updateBankRekening(
                    id,
                    payload
                ),

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "bank-rekening",
                        ],
                    }
                );
            },
        });
    };

export const useDeleteBankRekening =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn: (
                id: number
            ) =>
                deleteBankRekening(
                    id
                ),

            onSuccess: () => {
                queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "bank-rekening",
                        ],
                    }
                );
            },
        });
    };