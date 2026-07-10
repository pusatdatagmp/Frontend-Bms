import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTemplateSurat } from "@/services/master/templateSuratService";

export const useDeleteTemplateSurat = () => {
    const queryClient =
        useQueryClient();

    return useMutation({
        mutationFn: deleteTemplateSurat,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "template-surat",
                ],
            });
        },
    });
};