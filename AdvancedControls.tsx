"use client";

import { useState } from "react";
import { 
  SparklesIcon, 
  ChartBarIcon, 
  CogIcon, 
  CodeBracketIcon,
  TableCellsIcon,
  LightBulbIcon
} from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import axios from "axios";

interface AdvancedControlsProps {
  data: any;
  onOperationComplete: (result: any) => void;
}

export default function AdvancedControls({ data, onOperationComplete }: AdvancedControlsProps) {
  const [activeTab, setActiveTab] = useState("powerquery");
  const [isLoading, setIsLoading] = useState(false);

  const handlePowerQuery = async (operation: string) => {
    setIsLoading(true);
    try {
      let response;
      
      switch (operation) {
        case "optimize":
          response = await axios.post("http://localhost:8001/api/advanced/power-query/optimize", {
            query_definition: {
              name: "CurrentQuery",
              steps: data.columns?.map((col: any) => ({
                type: "change_type",
                column: col.name,
                new_type: col.type
              })) || []
            }
          });
          break;
          
        case "create":
          response = await axios.post("http://localhost:8001/api/advanced/power-query/create", {
            data_source: {
              type: "excel",
              path: "current_workbook"
            },
            transformations: [
              {
                type: "filter",
                condition: "each [Column] <> null"
              },
              {
                type: "change_type",
                column_transformations: '{"Column1": "Int64.Type", "Column2": "Text.Type"}'
              }
            ]
          });
          break;
          
        default:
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
      const response = await axios.post("http://localhost:8001/api/advanced/charts/create", {
        data: data,
        chart_type: chartType,
        chart_config: {
          title: `Graphique ${chartType} généré par IA`,
          style: "modern",
          interactive: true
        }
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
      const response = await axios.post("http://localhost:8001/api/advanced/dax/measure", {
        measure_config: {
          name: `Measure_${measureType}`,
          type: measureType,
          value_column: data.columns?.find((col: any) => col.type === "number")?.name || "Value",
          description: `Mesure ${measureType} générée par ProExcelAI`
        }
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
      const taskDescriptions = {
        clean: "Nettoie les données en supprimant les doublons et en formatant les colonnes",
        format: "Applique un formatage professionnel avec des couleurs et des bordures",
        automate: "Crée une automatisation pour rafraîchir les données et générer un rapport"
      };

      const response = await axios.post("http://localhost:8001/api/advanced/vba/generate", {
        task_description: taskDescriptions[taskType as keyof typeof taskDescriptions],
        context: {
          data_shape: {
            rows: data.total_rows || 0,
            columns: data.total_columns || 0
          },
          column_types: data.columns?.map((col: any) => ({
            name: col.name,
            type: col.type
          })) || []
        }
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

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-6">
        <SparklesIcon className="h-6 w-6 text-blue-600 mr-2" />
        <h3 className="text-lg font-semibold">Contrôles Avancés</h3>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 border-b">
        {[
          { id: "powerquery", name: "Power Query", icon: TableCellsIcon },
          { id: "charts", name: "Graphiques", icon: ChartBarIcon },
          { id: "dax", name: "DAX", icon: LightBulbIcon },
          { id: "vba", name: "VBA", icon: CodeBracketIcon },
          { id: "automation", name: "Automatisation", icon: CogIcon }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-4 py-2 border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <tab.icon className="h-4 w-4 mr-2" />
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
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
              >
                Optimiser les requêtes
              </button>
              <button
                onClick={() => handlePowerQuery("create")}
                disabled={isLoading}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
              >
                Créer une requête
              </button>
            </div>
            <div className="text-sm text-gray-600">
              <p>• Optimisation automatique des transformations</p>
              <p>• Détection des colonnes inutiles</p>
              <p>• Amélioration des performances</p>
            </div>
          </div>
        )}

        {activeTab === "charts" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">Graphiques Avancés</h4>
            <div className="grid grid-cols-3 gap-3">
              {["column", "line", "pie", "scatter", "combo", "dashboard"].map((type) => (
                <button
                  key={type}
                  onClick={() => handleChart(type)}
                  disabled={isLoading}
                  className="px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50 text-sm"
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              <p>• Graphiques recommandés par IA</p>
              <p>• Formatage automatique</p>
              <p>• Dashboards interactifs</p>
            </div>
          </div>
        )}

        {activeTab === "dax" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">Mesures DAX</h4>
            <div className="grid grid-cols-2 gap-3">
              {["yoy_growth", "moving_average", "ytd_total", "running_total"].map((type) => (
                <button
                  key={type}
                  onClick={() => handleDAX(type)}
                  disabled={isLoading}
                  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
                >
                  {type.replace(/_/g, " ").toUpperCase()}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              <p>• Mesures prédictives</p>
              <p>• Intelligence temporelle</p>
              <p>• Optimisation automatique</p>
            </div>
          </div>
        )}

        {activeTab === "vba" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">Génération VBA</h4>
            <div className="grid grid-cols-3 gap-3">
              {["clean", "format", "automate"].map((type) => (
                <button
                  key={type}
                  onClick={() => handleVBA(type)}
                  disabled={isLoading}
                  className="px-3 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 disabled:opacity-50"
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              <p>• Macros générées par IA</p>
              <p>• Gestion d'erreurs intégrée</p>
              <p>• Optimisation performance</p>
            </div>
          </div>
        )}

        {activeTab === "automation" && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 mb-3">Automatisation Complète</h4>
            <div className="bg-gray-50 p-4 rounded">
              <p className="text-sm text-gray-700 mb-3">
                Créez une solution d'automatisation complète en combinant Power Query, 
                DAX, graphiques et VBA.
              </p>
              <button
                disabled={isLoading}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
              >
                Lancer l'analyse intelligente
              </button>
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
