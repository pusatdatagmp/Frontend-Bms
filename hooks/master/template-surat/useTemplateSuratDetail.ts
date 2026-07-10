import { useQuery } from "@tanstack/react-query";
import {
    getTemplateSurat,
    TemplateSuratParams,
} from "@/services/master/templateSuratService";

export const useTemplateSurat = (
    params: TemplateSuratParams
) => {
    return useQuery({
        queryKey: [
            "template-surat",
            params,
        ],
        queryFn: () =>
            getTemplateSurat(params),
    });
};