// Componente que demuestra el Strategy Pattern para diferentes comportamientos de UI

import type { UnifiedProfile } from "@/core/models"
import { ProfileAdapterFactory } from "@/features/adapter-pattern/factories/ProfileAdapterFactory"
import { githubAPI } from "@/features/adapter-pattern/services"
import { DisplayStrategyFactory } from "@/features/strategy-pattern/factories/DisplayStrategyFactory"
import { useState } from "react"

interface StrategyDemoState {
  loading: boolean
  profile: UnifiedProfile | null
  error: string | null
  selectedStrategy: string
}

export const StrategyPatternDemo = () => {
  const [state, setState] = useState<StrategyDemoState>({
    loading: false,
    profile: null,
    error: null,
    selectedStrategy: "compact",
  })

  const loadSampleProfile = async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      // Obtenemos datos de ejemplo
      const rawData = await githubAPI.getUser("cess15")

      // Usamos el adaptador para transformar los datos
      const adapter = ProfileAdapterFactory.getAdapter("github")
      if (!adapter) {
        throw new Error("Adaptador no disponible")
      }

      const unifiedProfile = adapter.transform(rawData)
      setState((prev) => ({ ...prev, loading: false, profile: unifiedProfile }))
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : "Error desconocido",
      }))
    }
  }

  const renderProfileWithStrategy = () => {
    if (!state.profile) return null

    // Usamos la estrategia seleccionada para renderizar
    const strategy = DisplayStrategyFactory.getStrategy(state.selectedStrategy)
    if (!strategy) {
      return <div>Estrategia no encontrada</div>
    }

    return strategy.render(state.profile)
  }

  return (
    <div className="p-5 border-2 border-purple-600 rounded-lg m-2">
      <h2 className="text-2xl font-bold text-purple-600 mb-5 text-center border-b-2 pb-2">
        🎨 Strategy Pattern para Comportamientos de UI
      </h2>
      <p className="text-gray-600 text-sm mb-5">
        Diferentes estrategias de visualización para el mismo conjunto de datos
      </p>

      {/* Controles */}
      <div className="mb-5">
        <button
          type="button"
          onClick={loadSampleProfile}
          disabled={state.loading}
          className="px-4 py-2 bg-purple-600 text-white border-none rounded mr-3"
          style={{
            cursor: state.loading ? "not-allowed" : "pointer",
            opacity: state.loading ? 0.6 : 1,
          }}
        >
          {state.loading ? "⏳ Cargando..." : "📄 Cargar Perfil de Ejemplo"}
        </button>

        {state.profile && (
          <span className="text-gray-600 text-sm">
            ✅ Perfil cargado - Ahora selecciona una estrategia de visualización
          </span>
        )}
      </div>

      {/* Selector de estrategias */}
      {state.profile && (
        <div className="mb-5">
          <h4 className="m-0 mb-3 text-purple-600">
            🎛️ Cambiar Estrategia de Visualización:
          </h4>
          <div className="flex gap-2 flex-wrap">
            {DisplayStrategyFactory.getAllStrategies().map(
              ({ key, strategy }) => (
                <button
                  type="button"
                  key={key}
                  onClick={() =>
                    setState((prev) => ({ ...prev, selectedStrategy: key }))
                  }
                  className={`px-4 py-2 border-2 border-purple-600 rounded-full cursor-pointer text-xs font-bold transition duration-200 ${
                    state.selectedStrategy === key
                      ? "bg-purple-600 text-white"
                      : "bg-white text-purple-600 hover:bg-purple-50"
                  }`}
                >
                  {strategy.getName()}
                </button>
              ),
            )}
          </div>

          {/* Descripción de la estrategia actual */}
          <div className="mt-2 p-2 bg-gray-100 rounded text-sm text-gray-700">
            <strong>
              📝{" "}
              {DisplayStrategyFactory.getStrategy(
                state.selectedStrategy,
              )?.getName()}
              :
            </strong>{" "}
            {DisplayStrategyFactory.getStrategy(
              state.selectedStrategy,
            )?.getDescription()}
          </div>
        </div>
      )}

      {/* Error */}
      {state.error && (
        <div className="text-red-700 p-3 rounded mb-5 border border-red-300 bg-red-100">
          ❌ Error: {state.error}
        </div>
      )}

      {/* Renderizado con la estrategia seleccionada */}
      <div className="p-5 border-2 border-dashed border-purple-400 rounded-lg min-h-[200px] flex items-center justify-center">
        {state.loading ? (
          <div className="text-center text-gray-600">
            🔄 Transformando datos...
          </div>
        ) : state.profile ? (
          renderProfileWithStrategy()
        ) : (
          <div className="text-center text-gray-600">
            👆 Haz clic en "Cargar Perfil de Ejemplo" para comenzar
          </div>
        )}
      </div>

      {/* Explicación */}
      <div className="mt-5 text-sm text-gray-600">
        <strong>🎯 Ventajas del Strategy Pattern:</strong>
        <ul className="my-1 pl-5">
          <li>Mismos datos, múltiples formas de presentación</li>
          <li>Fácil cambiar comportamiento en tiempo de ejecución</li>
          <li>Cada estrategia encapsula un comportamiento específico</li>
          <li>Extensible: fácil agregar nuevas estrategias de visualización</li>
          <li>El componente principal no conoce los detalles de renderizado</li>
          <li>Cumple el principio Open/Closed</li>
        </ul>
      </div>
    </div>
  )
}
