import api from "@/lib/api";

export const getSuratJalanOptions = async () => {
    const [sppgRes, armadaRes, driverRes] = await Promise.all([
        api.get("/sppg", {
            params: { per_page: 100 },
        }),
        api.get("/armada", {
            params: { per_page: 100 },
        }),
        api.get("/surat-jalan/opsi-driver"),
    ]);

    return {
        sppg: sppgRes.data.data ?? [],
        armada: armadaRes.data.data ?? [],
        driver: driverRes.data.data ?? [],
    };
};