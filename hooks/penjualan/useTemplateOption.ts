import { useTemplateSurat } from "../master/template-surat/useTemplateSurat";

const { data: templateResponse } = useTemplateSurat({
  jenis_dokumen: "invoice",
  per_page: 100,
});

const invoiceTemplates = templateResponse?.data ?? [];