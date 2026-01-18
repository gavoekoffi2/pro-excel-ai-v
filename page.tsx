"use client";

import { useState } from "react";
import { CloudArrowUpIcon, SparklesIcon, ChartBarIcon } from "@heroicons/react/24/outline";
import FileUpload from "@/components/FileUpload";
import ChatInterface from "@/components/ChatInterface";
import DataPreview from "@/components/DataPreview";
import AdvancedControls from "@/components/AdvancedControls";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<any>(null);
  const [showChat, setShowChat] = useState(false);

  const handleFileProcessed = (processedData: any) => {
    setData(processedData);
    setShowChat(true);
  };

  const handleOperationComplete = (result: any) => {
    console.log("Advanced operation completed:", result);
    // Ici vous pouvez traiter les résultats des opérations avancées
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
            Automatisation intelligente d'Excel et des fichiers bureautiques grâce à l'IA
          </p>
        </header>

        {!showChat ? (
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <CloudArrowUpIcon className="h-10 w-10 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Import Intelligent</h3>
                <p className="text-gray-600 text-sm">
                  Importez facilement vos fichiers Excel et CSV avec analyse automatique
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <SparklesIcon className="h-10 w-10 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">IA Conversationnelle</h3>
                <p className="text-gray-600 text-sm">
                  Posez des questions en langage naturel et obtenez des réponses précises
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <ChartBarIcon className="h-10 w-10 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Automatisation</h3>
                <p className="text-gray-600 text-sm">
                  Nettoyage, transformation et génération de rapports automatiques
                </p>
              </div>
            </div>

            <FileUpload onFileProcessed={handleFileProcessed} />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4">Aperçu des données</h2>
                <DataPreview data={data} />
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4">Assistant IA</h2>
                <ChatInterface data={data} />
              </div>
            </div>
            <div className="space-y-6">
              <AdvancedControls data={data} onOperationComplete={handleOperationComplete} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
