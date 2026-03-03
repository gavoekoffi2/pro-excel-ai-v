"use client";

import { useState } from "react";
import {
  CloudArrowUpIcon,
  SparklesIcon,
  ChartBarIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import FileUpload from "@/components/FileUpload";
import ChatInterface from "@/components/ChatInterface";
import DataPreview from "@/components/DataPreview";
import AdvancedControls from "@/components/AdvancedControls";
import toast from "react-hot-toast";
import type { FileData, OperationResult } from "@/types";

export default function Home() {
  const [data, setData] = useState<FileData | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [lastOperation, setLastOperation] = useState<OperationResult | null>(
    null
  );

  const handleFileProcessed = (processedData: FileData) => {
    setData(processedData);
    setShowChat(true);
    setLastOperation(null);
  };

  const handleOperationComplete = (result: OperationResult) => {
    setLastOperation(result);
    if (result.success) {
      toast.success(result.message || "Opération terminée avec succès");
    } else {
      toast.error(result.message || "L'opération a échoué");
    }
  };

  const handleReset = () => {
    setData(null);
    setShowChat(false);
    setLastOperation(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex justify-center items-center mb-4">
            <SparklesIcon className="h-12 w-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">ProExcelAI</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Automatisation intelligente d&apos;Excel et des fichiers
            bureautiques gr&acirc;ce &agrave; l&apos;IA
          </p>
          {showChat && (
            <button
              onClick={handleReset}
              className="mt-4 inline-flex items-center px-4 py-2 bg-white text-gray-700 rounded-lg shadow-sm hover:bg-gray-50 transition-colors border border-gray-200"
            >
              <ArrowPathIcon className="h-4 w-4 mr-2" />
              Nouveau fichier
            </button>
          )}
        </header>

        {!showChat ? (
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <CloudArrowUpIcon className="h-10 w-10 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">
                  Import Intelligent
                </h3>
                <p className="text-gray-600 text-sm">
                  Importez facilement vos fichiers Excel et CSV avec analyse
                  automatique
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <SparklesIcon className="h-10 w-10 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">
                  IA Conversationnelle
                </h3>
                <p className="text-gray-600 text-sm">
                  Posez des questions en langage naturel et obtenez des
                  r&eacute;ponses pr&eacute;cises
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <ChartBarIcon className="h-10 w-10 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Automatisation</h3>
                <p className="text-gray-600 text-sm">
                  Nettoyage, transformation et g&eacute;n&eacute;ration de
                  rapports automatiques
                </p>
              </div>
            </div>

            <FileUpload onFileProcessed={handleFileProcessed} />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">
                    Aper&ccedil;u des donn&eacute;es
                  </h2>
                  {data?.file_name && (
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      {data.file_name}
                    </span>
                  )}
                </div>
                <DataPreview data={data!} />
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4">Assistant IA</h2>
                <ChatInterface data={data!} />
              </div>
            </div>
            <div className="space-y-6">
              <AdvancedControls
                data={data!}
                onOperationComplete={handleOperationComplete}
              />
              {lastOperation?.code && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="font-semibold mb-3">
                    R&eacute;sultat de l&apos;op&eacute;ration
                  </h3>
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto max-h-[300px] overflow-y-auto">
                    <code>{lastOperation.code}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
