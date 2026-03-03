"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  CloudArrowUpIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { uploadFile } from "@/lib/api";
import type { FileData } from "@/types";

interface FileUploadProps {
  onFileProcessed: (data: FileData) => void;
}

const MAX_FILE_SIZE_MB = 50;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

const ACCEPTED_TYPES = {
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
    ".xlsx",
  ],
  "application/vnd.ms-excel": [".xls"],
  "text/csv": [".csv"],
};

export default function FileUpload({ onFileProcessed }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const uploadedFile = acceptedFiles[0];
      if (!uploadedFile) return;

      if (!uploadedFile.name.match(/\.(xlsx|xls|csv)$/i)) {
        toast.error(
          "Veuillez uploader un fichier Excel (.xlsx, .xls) ou CSV"
        );
        return;
      }

      if (uploadedFile.size > MAX_FILE_SIZE_BYTES) {
        toast.error(
          `Le fichier dépasse la taille maximale de ${MAX_FILE_SIZE_MB} MB`
        );
        return;
      }

      setFile(uploadedFile);
      setUploading(true);
      setProgress(0);

      try {
        const response = await uploadFile(uploadedFile);
        setProgress(100);
        toast.success("Fichier analysé avec succès!");
        onFileProcessed(response.data);
      } catch (error) {
        console.error("Upload error:", error);
        toast.error("Erreur lors de l'analyse du fichier");
        setProgress(0);
      } finally {
        setUploading(false);
      }
    },
    [onFileProcessed]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    multiple: false,
    disabled: uploading,
  });

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : uploading
              ? "border-gray-200 bg-gray-50 cursor-wait"
              : "border-gray-300 hover:border-gray-400"
        }`}
      >
        <input {...getInputProps()} />

        {uploading ? (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600">Analyse du fichier en cours...</p>
            {progress > 0 && (
              <div className="w-48 mx-auto bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            )}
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
            <p className="text-sm text-blue-600">
              Cliquez pour remplacer ou glissez un nouveau fichier
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <CloudArrowUpIcon className="h-16 w-16 text-gray-400 mx-auto" />
            <div>
              <p className="text-lg font-medium text-gray-900">
                {isDragActive
                  ? "D\u00e9posez le fichier ici"
                  : "Glissez votre fichier Excel ou CSV ici"}
              </p>
              <p className="text-sm text-gray-500">
                ou cliquez pour s&eacute;lectionner
              </p>
            </div>
            <div className="text-xs text-gray-400">
              Formats support&eacute;s: .xlsx, .xls, .csv (max{" "}
              {MAX_FILE_SIZE_MB}MB)
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
