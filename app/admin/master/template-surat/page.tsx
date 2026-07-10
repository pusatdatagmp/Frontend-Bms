"use client";

import { useEffect, useMemo, useState } from "react";
import { Pencil, Trash2, Plus, ArrowUpDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
    extractErrorMessage,
    type Meta,
} from "@/lib/transaksiPembelian";
import { DEFAULT_INVOICE_THEME_CODE, INVOICE_THEMES } from "@/lib/invoiceThemes";
import axios from "axios";
import { getSortClass } from "@/lib/getSortClass";
import { useTemplateSurat } from "@/hooks/master/template-surat/useTemplateSuratDetail";
import { useUpdateTemplateSurat } from "@/hooks/master/template-surat/useUpdateTemplateSurat";
import { useDeleteTemplateSurat } from "@/hooks/master/template-surat/useDeleteTemplateSurat";
import { useCreateTemplateSurat } from "@/hooks/master/template-surat/useCreateTemplateSurat";


/* ================= TYPE ================= */
type Product = {
    id: number;
    nama_template: string;
    jenis_dokumen: string;
    is_default: boolean;
    file_name: string;
    file_path: string;
};

type FormType = {
    nama_template: string;
    jenis_dokumen: string;
    is_default: boolean;
};

type FieldErrors = {
    nama_template?: string;
    jenis_dokumen?: string;
    template_file?: string;
};

const initialMeta: Meta = {
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0,
    from: null,
    to: null,
};

export default function Page() {

    const [form, setForm] = useState<FormType>({
        nama_template: "",
        jenis_dokumen: "invoice",
        is_default: false,
    });

    const [templateFile, setTemplateFile] =
        useState<File | null>(null);

    type FieldErrors = Partial<Record<keyof FormType, string>>;

    const [editId, setEditId] = useState<number | null>(null);
    const [openForm, setOpenForm] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    /* ================= FILTER ================= */
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    /* ================= SORT ================= */
    const [sortField, setSortField] = useState<keyof Product>("nama_template");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    /* ================= PAGINATION ================= */
    const [currentPage, setCurrentPage] = useState(1);
    const perPage = 10;

    const {
        data: templateSuratResponse,
        isLoading: loading,
    } = useTemplateSurat({
        search,
        sort_field: sortField,
        sort_order: sortOrder,
        page: currentPage,
        per_page: perPage,
    });

    const data =
        templateSuratResponse?.data ?? [];

    const meta =
        templateSuratResponse?.meta ??
        initialMeta;

    const createMutation =
        useCreateTemplateSurat();

    const updateMutation =
        useUpdateTemplateSurat();

    const deleteMutation =
        useDeleteTemplateSurat();


    /* ================= HANDLE ================= */
    const formData = new FormData();
    useEffect(() => {
        const timeout = window.setTimeout(() => {
            setSearch(searchInput.trim());
            setCurrentPage(1);
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [searchInput]);

    const handleSubmit = async () => {
        const nextFieldErrors: FieldErrors = {};

        if (!form.nama_template.trim()) {
            nextFieldErrors.nama_template =
                "Nama template wajib diisi";
        }

        if (Object.keys(nextFieldErrors).length > 0) {
            setFieldErrors(nextFieldErrors);
            setSuccessMessage("");
            return;
        }

        // wajib upload hanya saat create
        if (!editId && !templateFile) {
            setErrorMessage(
                "File template wajib dipilih"
            );
            return;
        }

        try {
            setFieldErrors({});
            setErrorMessage("");
            setSuccessMessage("");

            const formData = new FormData();

            formData.append(
                "nama_template",
                form.nama_template
            );

            formData.append(
                "jenis_dokumen",
                form.jenis_dokumen
            );

            formData.append(
                "is_default",
                form.is_default ? "1" : "0"
            );

            if (templateFile) {
                formData.append(
                    "template_file",
                    templateFile
                );
            }

            if (editId) {
                await updateMutation.mutateAsync({
                    id: editId,
                    formData,
                });

                setSuccessMessage(
                    "Template berhasil diperbarui."
                );
            } else {
                await createMutation.mutateAsync(
                    formData
                );

                setSuccessMessage(
                    "Template berhasil ditambahkan."
                );
            }

            resetForm();
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const apiErrors =
                    error.response?.data?.errors;

                if (
                    apiErrors &&
                    typeof apiErrors === "object"
                ) {
                    const mappedErrors: FieldErrors =
                        {};

                    for (const key of Object.keys(
                        apiErrors
                    )) {
                        const firstMessage =
                            apiErrors[key]?.[0];

                        if (
                            typeof firstMessage ===
                            "string"
                        ) {
                            mappedErrors[
                                key as keyof FormType
                            ] = firstMessage;
                        }
                    }

                    if (
                        Object.keys(mappedErrors)
                            .length > 0
                    ) {
                        setFieldErrors(
                            mappedErrors
                        );
                        return;
                    }
                }
            }

            setErrorMessage(
                extractErrorMessage(error)
            );
        }
    };

    const handleEdit = (item: Product) => {
        setForm({
            nama_template: item.nama_template,
            jenis_dokumen: item.jenis_dokumen,
            is_default: item.is_default,
        });

        setTemplateFile(null);

        setEditId(item.id);
        setOpenForm(true);
    };


    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            await deleteMutation.mutateAsync(
                deleteId
            );

            setDeleteId(null);
            setErrorMessage("");
            setSuccessMessage(
                "Template berhasil dihapus."
            );

            if (
                data.length === 1 &&
                currentPage > 1
            ) {
                setCurrentPage(
                    (prev) => prev - 1
                );
            }
        } catch (error) {
            setErrorMessage(
                extractErrorMessage(error)
            );
            setSuccessMessage("");
        }
    };

    const resetForm = () => {
        setForm({
            nama_template: "",
            jenis_dokumen: "invoice",
            is_default: false,
        });

        setTemplateFile(null);

        setFieldErrors({});
        setErrorMessage("");
        setEditId(null);
        setOpenForm(false);
    };

    const handleSort = (field: keyof Product) => {
        if (sortField === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortOrder("asc");
        }
    };

    /* ================= PAGINATION ================= */
    const totalPages = useMemo(() => Math.max(meta.last_page || 1, 1), [meta.last_page]);

    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Template Surat</h1>
            </div>

            {errorMessage && !openForm ? (
                <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMessage}
                </div>
            ) : null}

            {successMessage ? (
                <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {successMessage}
                </div>
            ) : null}

            <div className="flex items-center justify-between">
                <input
                    placeholder="Cari template..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="border p-2 rounded-md w-1/4 bg-white shadow"
                />

                <button
                    onClick={() => {
                        setForm({
                            nama_template: "",
                            jenis_dokumen: "invoice",
                            is_default: false,
                        });

                        setTemplateFile(null);

                        setFieldErrors({});
                        setEditId(null);
                        setErrorMessage("");
                        setSuccessMessage("");
                        setOpenForm(true);
                    }}
                    className="flex items-center gap-2 bg-linear-to-t from-secondary via-primary to-secondary shadow-lg shadow-black/20 text-white px-4 py-2 rounded-lg hover:-translate-y-1 transition cursor-pointer"
                >
                    <Plus size={16} />
                    Tambah Data
                </button>
            </div>

            {/* TABLE */}
            <div className="bg-white/70 backdrop-blur-lg rounded-lg shadow overflow-auto">
                <table className="w-full text-sm">
                    <thead className="bg-white shadow-lg">
                        <tr>
                            <th className="p-3">
                                <button onClick={() => handleSort("id")} className={`flex w-full items-center justify-center gap-2 transition-colors ${getSortClass(
                                    sortField,
                                    "id"
                                )}`}>
                                    No <ArrowUpDown size={14} />
                                </button>
                            </th>

                            <th className="p-3">
                                <button onClick={() => handleSort("nama_template")} className={`flex items-center gap-2 transition-colors ${getSortClass(
                                    sortField,
                                    "nama_template"
                                )}`}>
                                    Nama Template <ArrowUpDown size={14} />
                                </button>
                            </th>

                            <th className="p-3">
                                <button onClick={() => handleSort("jenis_dokumen")} className={`flex items-center gap-2 transition-colors ${getSortClass(
                                    sortField,
                                    "jenis_dokumen"
                                )}`}>
                                    Jenis Template <ArrowUpDown size={14} />
                                </button>
                            </th>

                            <th className="p-3">
                                <button onClick={() => handleSort("is_default")} className={`flex items-center gap-2 transition-colors ${getSortClass(
                                    sortField,
                                    "is_default"
                                )}`}>
                                    Default <ArrowUpDown size={14} />
                                </button>
                            </th>

                            <th className="p-3 text-center">Aksi</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((item, index) => (
                            <tr key={item.id} className="border-t border-primary/20 hover:bg-lime-100/80">
                                <td className="p-3 text-center">
                                    {sortField === "id" ? item.id : ((meta.current_page || 1) - 1) * (meta.per_page || perPage) + index + 1}
                                </td>
                                <td className="p-3">{item.nama_template}</td>
                                <td className="p-3">{item.jenis_dokumen}</td>
                                <td className="p-3">{item.is_default ? "Ya" : "Tidak"}</td>
                                <td className="p-3 flex justify-center gap-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="p-2 bg-blue-500/30 text-blue-700 rounded-md"
                                    >
                                        <Pencil size={14} />
                                    </button>

                                    <button
                                        onClick={() => setDeleteId(item.id)}
                                        className="p-2 bg-red-500/30 text-red-700 rounded-md"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="flex justify-end gap-2">
                <button
                    disabled={(meta.current_page || 1) === 1 || loading}
                    onClick={() => setCurrentPage((p) => p - 1)}
                    className="px-3 py-1 border rounded-md"
                >
                    Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        disabled={loading}
                        className={`px-3 py-1 border rounded-md ${meta.current_page === i + 1 ? "bg-primary text-white" : ""
                            }`}
                    >
                        {i + 1}
                    </button>
                ))}

                <button
                    disabled={(meta.current_page || 1) === totalPages || totalPages === 0 || loading}
                    onClick={() => setCurrentPage((p) => p + 1)}
                    className="px-3 py-1 border rounded-md"
                >
                    Next
                </button>
            </div>

            {/* FORM MODAL */}
            <AnimatePresence>
                {openForm && (
                    <Modal onClose={resetForm}>
                        <motion.div className="bg-white rounded-lg p-6 w-full max-w-3xl space-y-4">
                            <h2 className="text-lg font-semibold">
                                {editId ? "Edit Template Surat" : "Tambah Template Surat"}
                            </h2>

                            {errorMessage ? (
                                <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                                    {errorMessage}
                                </div>
                            ) : null}

                            {/* Nama Template */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium">
                                    Nama Template
                                </label>

                                <input
                                    placeholder="Contoh: Invoice Modern"
                                    value={form.nama_template}
                                    onChange={(e) => {
                                        setForm({
                                            ...form,
                                            nama_template: e.target.value,
                                        });

                                        setFieldErrors((prev) => ({
                                            ...prev,
                                            nama_template: undefined,
                                        }));

                                        setErrorMessage("");
                                    }}
                                    className={`w-full border p-2 rounded-md ${fieldErrors.nama_template
                                        ? "border-red-500"
                                        : ""
                                        }`}
                                />

                                {fieldErrors.nama_template && (
                                    <p className="text-xs text-red-600">
                                        {fieldErrors.nama_template}
                                    </p>
                                )}
                            </div>

                            {/* Jenis Dokumen */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium">
                                    Jenis Dokumen
                                </label>

                                <select
                                    value={form.jenis_dokumen}
                                    onChange={(e) => {
                                        setForm({
                                            ...form,
                                            jenis_dokumen: e.target.value,
                                        });

                                        setErrorMessage("");
                                    }}
                                    className="w-full border p-2 rounded-md"
                                >
                                    <option value="invoice">
                                        Invoice
                                    </option>

                                    <option value="surat_jalan">
                                        Surat Jalan
                                    </option>

                                    <option value="tanda_terima">
                                        Tanda Terima
                                    </option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Template DOCX
                                </label>

                                <input
                                    type="file"
                                    accept=".docx"
                                    onChange={(e) => {
                                        const file =
                                            e.target.files?.[0] ?? null;

                                        setTemplateFile(file);

                                        setErrorMessage("");
                                    }}
                                    className="w-full border p-2 rounded-md"
                                />

                                <p className="text-xs text-gray-500">
                                    Format DOCX maksimal 5MB
                                </p>
                            </div>

                            {/* Default */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={form.is_default}
                                    onChange={(e) => {
                                        setForm({
                                            ...form,
                                            is_default: e.target.checked,
                                        });
                                    }}
                                />

                                <label className="text-sm">
                                    Jadikan template default
                                </label>
                            </div>

                            {/* HTML Template */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium">
                                    HTML Template
                                </label>

                            </div>

                            {/* Placeholder Helper */}
                            <div className="rounded-md bg-gray-50 border p-3">
                                <p className="text-sm font-medium mb-2">
                                    Placeholder yang tersedia
                                </p>

                                <div className="flex flex-wrap gap-2 text-xs">
                                    <span className="px-2 py-1 bg-white border rounded">
                                        {"{{company_name}}"}
                                    </span>

                                    <span className="px-2 py-1 bg-white border rounded">
                                        {"{{company_address}}"}
                                    </span>

                                    <span className="px-2 py-1 bg-white border rounded">
                                        {"{{customer_name}}"}
                                    </span>

                                    <span className="px-2 py-1 bg-white border rounded">
                                        {"{{invoice_number}}"}
                                    </span>

                                    <span className="px-2 py-1 bg-white border rounded">
                                        {"{{invoice_date}}"}
                                    </span>

                                    <span className="px-2 py-1 bg-white border rounded">
                                        {"{{grand_total}}"}
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={resetForm}
                                    className="px-4 py-2 bg-gray-200 rounded-md"
                                >
                                    Batal
                                </button>

                                <button
                                    onClick={handleSubmit}
                                    className="px-4 py-2 bg-blue-700 text-white rounded-md"
                                >
                                    Simpan
                                </button>
                            </div>
                        </motion.div>
                    </Modal>
                )}
            </AnimatePresence>

            {/* MODAL DELETE */}
            <AnimatePresence>
                {deleteId && (
                    <Modal onClose={() => setDeleteId(null)}>
                        <motion.div className="bg-white rounded-lg p-6 w-full max-w-sm text-center space-y-4">
                            <h2 className="text-lg font-semibold">
                                Hapus Data?
                            </h2>

                            <div className="flex justify-center gap-2">
                                <button
                                    onClick={() => setDeleteId(null)}
                                    className="px-4 py-2 bg-gray-200 rounded-md"
                                >
                                    Batal
                                </button>

                                <button
                                    onClick={handleDelete}
                                    className="px-4 py-2 bg-red-600 text-white rounded-md"
                                >
                                    Hapus
                                </button>
                            </div>
                        </motion.div>
                    </Modal>
                )}
            </AnimatePresence>
        </div>
    );
}

/* MODAL tetap sama */
function Modal({
    children,
    onClose,
}: {
    children: React.ReactNode;
    onClose: () => void;
}) {
    return (
        <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </motion.div>
    );
}


