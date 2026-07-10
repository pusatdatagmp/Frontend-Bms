import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTemplateSurat } from "@/services/master/templateSuratService";

export const useUpdateTemplateSurat = () => {
    const queryClient =
        useQueryClient();

    return useMutation({
        mutationFn: updateTemplateSurat,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "template-surat",
                ],
            });
        },
    });
};