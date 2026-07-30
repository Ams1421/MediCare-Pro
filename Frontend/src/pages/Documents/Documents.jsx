import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import EmptyState from "../../components/common/EmptyState";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";
import SearchBar from "../../components/common/SearchBar";
import Table from "../../components/common/Table";
import Badge from "../../components/common/Badge";

import { documentApi } from "../../api/documentApi";
import { patientApi } from "../../api/patientApi";
import { doctorApi } from "../../api/doctorApi";

export default function Documents() {
  const [documents, setDocuments] = useState([]);

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const [documentToDelete, setDocumentToDelete] = useState(null);

  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("");
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await documentApi.getAll();

      setDocuments(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load documents.");
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedData = async () => {
    try {
      const [patientsResponse, doctorsResponse] = await Promise.all([
        patientApi.getAll(),
        doctorApi.getAll(),
      ]);

      setPatients(patientsResponse.data);
      setDoctors(doctorsResponse.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDocuments();
    fetchRelatedData();
  }, []);

  const filteredDocuments = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return documents;
    }

    return documents.filter((document) => {
      const fileName = document.fileName?.toLowerCase() || "";
      const contentType = document.contentType?.toLowerCase() || "";
      const categoryName = String(document.category ?? "").toLowerCase();

      return (
        fileName.includes(query) ||
        contentType.includes(query) ||
        categoryName.includes(query)
      );
    });
  }, [documents, search]);

  const resetUploadForm = () => {
    setFile(null);
    setCategory("");
    setPatientId("");
    setDoctorId("");
  };

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!file) {
      alert("Please select a file.");
      return;
    }

    if (!category) {
      alert("Please select a document category.");
      return;
    }

    try {
      setUploading(true);

      await documentApi.upload({
        file,
        category: Number(category),
        patientId,
        doctorId,
      });

      await fetchDocuments();

      resetUploadForm();
      setIsUploadModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Unable to upload document.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await documentApi.delete(id);

      await fetchDocuments();

      setDocumentToDelete(null);
    } catch (err) {
      console.error(err);
      alert("Unable to delete document.");
    }
  };

  const handleOpenDocument = (document) => {
    if (!document.filePath) {
      alert("Document path is not available.");
      return;
    }

    window.open(document.filePath, "_blank", "noopener,noreferrer");
  };

  const formatFileSize = (size) => {
    if (!size) return "0 B";

    if (size < 1024) {
      return `${size} B`;
    }

    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatCategory = (value) => {
    if (value === null || value === undefined) {
      return "-";
    }

    if (typeof value === "string") {
      return value;
    }

    return String(value);
  };

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Documents"
          subtitle="Manage patient and medical documents."
        />

        <p className="mt-10 text-center">Loading documents...</p>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <PageHeader
          title="Documents"
          subtitle="Manage patient and medical documents."
        />

        <p className="mt-10 text-center text-red-600">{error}</p>
      </MainLayout>
    );
  }
  return (
    <MainLayout>
      <PageHeader
        title="Documents"
        subtitle="Manage patient and medical documents."
      />

      {/* Toolbar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <SearchBar
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Button onClick={() => setIsUploadModalOpen(true)}>
          Upload Document
        </Button>
      </div>

      {/* Documents */}
      {filteredDocuments.length === 0 ? (
        <EmptyState
          title="No Documents Found"
          description="Upload your first medical document."
          buttonText="Upload Document"
          onAction={() => setIsUploadModalOpen(true)}
        />
      ) : (
        <>
          <div className="mt-8 overflow-x-auto">
            <Table
              columns={[
                "File Name",
                "Type",
                "Category",
                "Size",
                "Uploaded",
                "Actions",
              ]}
            >
              {filteredDocuments.map((document) => (
                <tr
                  key={document.id}
                  className="border-t hover:bg-slate-50 transition"
                >
                  {/* File Name */}
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="truncate font-medium">
                        {document.fileName}
                      </p>
                    </div>
                  </td>

                  {/* Content Type */}
                  <td className="px-6 py-4">
                    <Badge>{document.contentType || "Unknown"}</Badge>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    {formatCategory(document.category)}
                  </td>

                  {/* File Size */}
                  <td className="px-6 py-4">
                    {formatFileSize(document.fileSize)}
                  </td>

                  {/* Created Date */}
                  <td className="px-6 py-4">
                    {document.createdAt
                      ? new Date(document.createdAt).toLocaleDateString("en-GB")
                      : "-"}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleOpenDocument(document)}
                        className="text-blue-600 transition hover:text-blue-800"
                      >
                        Open
                      </button>

                      <button
                        type="button"
                        onClick={() => setDocumentToDelete(document)}
                        className="text-red-600 transition hover:text-red-800"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          </div>

          <Pagination total={filteredDocuments.length} page={1} pageSize={10} />
        </>
      )}

      {/* Upload Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        title="Upload Document"
        onClose={() => {
          if (!uploading) {
            resetUploadForm();
            setIsUploadModalOpen(false);
          }
        }}
      >
        <form onSubmit={handleUpload} className="space-y-5">
          {/* File */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Select File
            </label>

            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
              disabled={uploading}
            />

            {file && (
              <p className="mt-2 text-sm text-slate-500">
                Selected: {file.name}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Document Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500"
              disabled={uploading}
            >
              <option value="">Select Category</option>

              <option value="1">Patient Photo</option>
              <option value="2">Doctor Photo</option>
              <option value="3">Medical Report</option>
              <option value="4">Prescription</option>
              <option value="5">Lab Report</option>
              <option value="6">Other</option>
            </select>
          </div>

          {/* Patient */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Patient
            </label>

            <select
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500"
              disabled={uploading}
            >
              <option value="">Select Patient</option>

              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.firstName} {patient.lastName}
                </option>
              ))}
            </select>
          </div>

          {/* Doctor */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Doctor
            </label>

            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500"
              disabled={uploading}
            >
              <option value="">Select Doctor</option>

              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  Dr. {doctor.firstName} {doctor.lastName}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              className="bg-slate-500 hover:bg-slate-600"
              onClick={() => {
                resetUploadForm();
                setIsUploadModalOpen(false);
              }}
              disabled={uploading}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={uploading}>
              {uploading ? "Uploading..." : "Upload Document"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={documentToDelete !== null}
        title="Delete Document"
        message={
          documentToDelete
            ? `Are you sure you want to delete "${documentToDelete.fileName}"?`
            : ""
        }
        onCancel={() => setDocumentToDelete(null)}
        onConfirm={() => {
          if (documentToDelete) {
            handleDelete(documentToDelete.id);
          }
        }}
      />
    </MainLayout>
  );
}
