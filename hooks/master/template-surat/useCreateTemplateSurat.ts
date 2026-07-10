import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTemplateSurat } from "@/services/master/templateSuratService";

export const useCreateTemplateSurat = () => {
    const queryClient =
        useQueryClient();

    return useMutation({
        mutationFn: createTemplateSurat,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "template-surat",
                ],
            });
        },
    });
};