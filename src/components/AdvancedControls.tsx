"use client";

import { useState } from "react";
import {
  SparklesIcon,
  ChartBarIcon,
  CogIcon,
  CodeBracketIcon,
  TableCellsIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import {
  powerQueryOptimize,
  powerQueryCreate,
  createChart,
  createDAXMeasure,
  generateVBA,
  runCompleteAutomation,
} from "@/lib/api";
import type { FileData, OperationResult } from "@/types";

interface AdvancedControlsProps {
  data: FileData;
  onOperationComplete: (result: OperationResult) => void;
}

const TABS = [
  { id: "powerquery", name: "Power Query", icon: TableCellsIcon },
  { id: "charts", name: "Graphiques", icon: ChartBarIcon },
  { id: "dax", name: "DAX", icon: LightBulbIcon },
  { id: "vba", name: "VBA", icon: CodeBracketIcon },
  { id: "automation", name: "Auto", icon: CogIcon },
] as const;

const CHART_TYPES = [
  { id: "column", label: "Colonnes" },
  { id: "line", label: "Lignes" },
  { id: "pie", label: "Secteurs" },
  { id: "scatter", label: "Nuages" },
  { id: "combo", label: "Combo" },
  { id: "dashboard", label: "Dashboard" },
] as const;

const DAX_TYPES = [
  { id: "yoy_growth", label: "Croissance A/A" },
  { id: "moving_average", label: "Moy. Mobile" },
  { id: "ytd_total", label: "Total YTD" },
  { id: "running_total", label: "Cumul" },
] as const;

const VBA_TYPES = [
  { id: "clean", label: "Nettoyer" },
  { id: "format", label: "Formater" },
  { id: "automate", label: "Automatiser" },
] as const;

export default function AdvancedControls({
  data,
  onOperationComplete,
}: AdvancedControlsProps) {
  const [activeTab, setActiveTab] = useState("powerquery");
  const [isLoading, setIsLoading] = useState(false);

  const handlePowerQuery = async (operation: string) => {
    setIsLoading(true);
    try {
      let response;

      if (operation === "optimize") {
        response = await powerQueryOptimize({
          name: "CurrentQuery",
          steps:
            data.columns?.map((col) => ({
              type: "change_type",
              column: col.name,
              new_type: col.type,
            })) || [],
        });
      } else if (operation === "create") {
        response = await powerQueryCreate(
          { type: "excel", path: "current_workbook" },
          [
            { type: "filter", condition: "each [Column] <> null" },
            {
              type: "change_type",
              column_transformations:
                '{"Column1": "Int64.Type", "Column2": "Text.Type"}',
            },
          ]
        );
      } else {
        throw new Error("Opération non reconnue");
      }

      onOperationComplete(response.data);
      toast.success("Opération Power Query terminée!");
    } catch (error) {
      console.error("Power Query error:", error);
      toast.error("Erreur lors de l'opération Power Query");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChart = async (chartType: string) => {
    setIsLoading(true);
    try {
      const response = await createChart(data, chartType, {
        title: `Graphique ${chartType} généré par IA`,
        style: "modern",
        interactive: true,
      });

      onOperationComplete(response.data);
      toast.success(`Graphique ${chartType} créé!`);
    } catch (error) {
      console.error("Chart error:", error);
      toast.error("Erreur lors de la création du graphique");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDAX = async (measureType: string) => {
    setIsLoading(true);
    try {
      const response = await createDAXMeasure({
        name: `Measure_${measureType}`,
        type: measureType,
        value_column:
          data.columns?.find((col) => col.type === "number")?.name || "Value",
        description: `Mesure ${measureType} générée par ProExcelAI`,
      });

      onOperationComplete(response.data);
      toast.success(`Mesure DAX ${measureType} créée!`);
    } catch (error) {
      console.error("DAX error:", error);
      toast.error("Erreur lors de la création de la mesure DAX");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVBA = async (taskType: string) => {
    setIsLoading(true);
    try {
      const taskDescriptions: Record<string, string> = {
        clean:
          "Nettoie les données en supprimant les doublons et en formatant les colonnes",
        format:
          "Applique un formatage professionnel avec des couleurs et des bordures",
        automate:
          "Crée une automatisation pour rafraîchir les données et générer un rapport",
      };

      const response = await generateVBA(taskDescriptions[taskType], {
        data_shape: {
          rows: data.total_rows || 0,
          columns: data.total_columns || 0,
        },
        column_types:
          data.columns?.map((col) => ({
            name: col.name,
            type: col.type,
          })) || [],
      });

      onOperationComplete(response.data);
      toast.success(`Macro VBA ${taskType} générée!`);
    } catch (error) {
      console.error("VBA error:", error);
      toast.error("Erreur lors de la génération VBA");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAutomation = async () => {
    setIsLoading(true);
    try {
      const response = await runCompleteAutomation(data);
      onOperationComplete(response.data);
      toast.success("Analyse intelligente complète terminée!");
    } catch (error) {
      console.error("Automation error:", error);
      toast.error("Erreur lors de l'automatisation complète");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-6">
        <SparklesIcon className="h-6 w-6 text-blue-600 mr-2" />
        <h3 className="text-lg font-semibold">Contr&ocirc;les Avanc&eacute;s</h3>
      </div>

      {/* Tabs - responsive: horizontal scroll on small screens */}
      <div className="flex overflow-x-auto -mx-6 px-6 mb-6 border-b scrollbar-hide">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-3 py-2 border-b-2 transition-colors whitespace-nowrap text-sm ${
              activeTab === tab.id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <tab.icon className="h-4 w-4 mr-1.5 flex-shrink-0" />
            {tab.name}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[200px]">
        {activeTab === "powerquery" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">Power Query</h4>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handlePowerQuery("optimize")}
                disabled={isLoading}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 text-sm"
              >
                Optimiser les requ&ecirc;tes
              </button>
              <button
                onClick={() => handlePowerQuery("create")}
                disabled={isLoading}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 text-sm"
              >
                Cr&eacute;er une requ&ecirc;te
              </button>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>&bull; Optimisation automatique des transformations</p>
              <p>&bull; D&eacute;tection des colonnes inutiles</p>
              <p>&bull; Am&eacute;lioration des performances</p>
            </div>
          </div>
        )}

        {activeTab === "charts" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">
              Graphiques Avanc&eacute;s
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CHART_TYPES.map((chart) => (
                <button
                  key={chart.id}
                  onClick={() => handleChart(chart.id)}
                  disabled={isLoading}
                  className="px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50 text-sm"
                >
                  {chart.label}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>&bull; Graphiques recommand&eacute;s par IA</p>
              <p>&bull; Formatage automatique</p>
              <p>&bull; Dashboards interactifs</p>
            </div>
          </div>
        )}

        {activeTab === "dax" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">Mesures DAX</h4>
            <div className="grid grid-cols-2 gap-3">
              {DAX_TYPES.map((dax) => (
                <button
                  key={dax.id}
                  onClick={() => handleDAX(dax.id)}
                  disabled={isLoading}
                  className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50 text-sm"
                >
                  {dax.label}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>&bull; Mesures pr&eacute;dictives</p>
              <p>&bull; Intelligence temporelle</p>
              <p>&bull; Optimisation automatique</p>
            </div>
          </div>
        )}

        {activeTab === "vba" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">
              G&eacute;n&eacute;ration VBA
            </h4>
            <div className="grid grid-cols-3 gap-3">
              {VBA_TYPES.map((vba) => (
                <button
                  key={vba.id}
                  onClick={() => handleVBA(vba.id)}
                  disabled={isLoading}
                  className="px-3 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 disabled:opacity-50 text-sm"
                >
                  {vba.label}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>&bull; Macros g&eacute;n&eacute;r&eacute;es par IA</p>
              <p>&bull; Gestion d&apos;erreurs int&eacute;gr&eacute;e</p>
              <p>&bull; Optimisation performance</p>
            </div>
          </div>
        )}

        {activeTab === "automation" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">
              Automatisation Compl&egrave;te
            </h4>
            <div className="bg-gray-50 p-4 rounded">
              <p className="text-sm text-gray-700 mb-3">
                Cr&eacute;ez une solution d&apos;automatisation compl&egrave;te
                en combinant Power Query, DAX, graphiques et VBA.
              </p>
              <button
                onClick={handleAutomation}
                disabled={isLoading}
                className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50 transition-colors"
              >
                Lancer l&apos;analyse intelligente
              </button>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>&bull; Combine toutes les fonctionnalit&eacute;s</p>
              <p>&bull; Rapport complet g&eacute;n&eacute;r&eacute; automatiquement</p>
              <p>&bull; Optimisations recommand&eacute;es par IA</p>
            </div>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="mt-4 flex items-center text-sm text-gray-600">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
          Traitement en cours...
        </div>
      )}
    </div>
  );
}
