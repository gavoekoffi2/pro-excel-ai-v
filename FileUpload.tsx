"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { CloudArrowUpIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import axios from "axios";

interface FileUploadProps {
  onFileProcessed: (data: any) => void;
}

export default function FileUpload({ onFileProcessed }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const uploadedFile = acceptedFiles[0];
    if (!uploadedFile) return;

    if (!uploadedFile.name.match(/\.(xlsx|xls|csv)$/)) {
      toast.error("Veuillez uploader un fichier Excel (.xlsx, .xls) ou CSV");
      return;
    }

    setFile(uploadedFile);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);

      const response = await axios.post("http://localhost:8000/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Fichier analysé avec succès!");
      onFileProcessed(response.data);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Erreur lors de l'analyse du fichier");
    } finally {
      setUploading(false);
    }
  }, [onFileProcessed]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
      "application/vnd.ms-excel": [".xls"],
      "text/csv": [".csv"],
    },
    multiple: false,
  });

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-gray-400"
        }`}
      >
        <input {...getInputProps()} />
        
        {uploading ? (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600">Analyse du fichier en cours...</p>
          </div>
        ) : file ? (
          <div className="space-y-4">
            <DocumentTextIcon className="h-16 w-16 text-green-600 mx-auto" />
            <div>
              <p className="text-lg font-medium text-gray-900">{file.name}</p>
              <p className="text-sm text-gray-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <p className="text-sm text-blue-600">Cliquez pour remplacer ou glissez un nouveau fichier</p>
          </div>
        ) : (
          <div className="space-y-4">
            <CloudArrowUpIcon className="h-16 w-16 text-gray-400 mx-auto" />
            <div>
              <p className="text-lg font-medium text-gray-900">
                {isDragActive ? "Déposez le fichier ici" : "Glissez votre fichier Excel ou CSV ici"}
              </p>
              <p className="text-sm text-gray-500">ou cliquez pour sélectionner</p>
            </div>
            <div className="text-xs text-gray-400">
              Formats supportés: .xlsx, .xls, .csv (max 50MB)
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
