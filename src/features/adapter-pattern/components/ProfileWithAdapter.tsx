// Ejemplo CON Adapter Pattern - Transformación de datos unificada
import type { UnifiedProfile } from "@/core/models"
import UnifiedProfileCard from "@/features/adapter-pattern/components/UnifiedProfileCard"
import { ProfileAdapterFactory } from "@/features/adapter-pattern/factories/ProfileAdapterFactory"
import { fetchProfile } from "@/features/adapter-pattern/services"
import { useState } from "react"

interface ProfileState {
  loading: boolean
  profile: UnifiedProfile | null
  error: string | null
}

export const ProfileWithAdapter = () => {
  const [profileState, setProfileState] = useState<ProfileState>({
    loading: false,
    profile: null,
    error: null,
  })

  const handleButtonClick = async (key: string, username: string) => {
    setProfileState({ loading: true, profile: null, error: null })
    const { loading, profile, error } = await fetchProfile({
      platform: key,
      username,
    })
    setProfileState({ loading, profile, error })
  }

  return (
    <div className="p-5 border-2 border-green-500 rounded-lg m-2.5">
      <h2 className="text-green-500">✅ Con Adapter Pattern</h2>
      <p className="text-gray-600 text-sm">
        Transformación de datos unificada con adaptadores
      </p>

      <div className="mb-5">
        <h4>Buscar Perfil de Usuario</h4>
        <div className="flex gap-2 flex-wrap mb-2">
          {ProfileAdapterFactory.getAllAdapters().map(({ key, adapter }) => (
            <button
              type="button"
              key={key}
              onClick={() => handleButtonClick(key, "cess15")}
              disabled={profileState.loading}
              className={`px-4 py-2.5 border-none rounded text-white border-2 bg-${adapter.getPlatformColor()}
                ${profileState.loading ? "opacity-60 cursor-not-allowed" : "hover:opacity-90 cursor-pointer"}
              `}
            >
              {adapter.getPlatformName()}
            </button>
          ))}
        </div>
      </div>

      {profileState.loading && (
        <div className="p-4 mb-4 text-center italic text-gray-600">
          🔄 Transformando datos del perfil...
        </div>
      )}

      {profileState.error && (
        <div className="bg-gray-100 p-4 mt-5 border-2 border-red-400 rounded">
          ❌ Error: {profileState.error}
        </div>
      )}

      {/* Un solo componente para todos los perfiles */}
      {profileState.profile && (
        <UnifiedProfileCard profile={profileState.profile} />
      )}

      <div className="mt-5 text-xs text-gray-600">
        <strong>✅ Ventajas de esta implementación:</strong>
        <ul className="my-1 pl-5">
          <li>Interfaz unificada para todos los perfiles</li>
          <li>Componente de UI reutilizable</li>
          <li>Transformación de datos separada de la presentación</li>
          <li>Fácil agregar nuevas plataformas</li>
          <li>Código del componente limpio y simple</li>
          <li>Cada adaptador tiene una responsabilidad específica</li>
        </ul>
      </div>
    </div>
  )
}
