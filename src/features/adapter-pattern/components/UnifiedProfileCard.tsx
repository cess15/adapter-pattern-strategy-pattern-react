import type { UnifiedProfile } from "@/core/models"
import { ProfileAdapterFactory } from "@/features/adapter-pattern/factories/ProfileAdapterFactory"

// Componente reutilizable para mostrar cualquier perfil unificado
const UnifiedProfileCard: React.FC<{
  profile: UnifiedProfile
}> = ({ profile }) => {
  const adapter = ProfileAdapterFactory.getAdapter(profile.platform)
  const platformColor = adapter?.getPlatformColor() || "#666"

  return (
    <div
      className={`rounded-lg p-5 bg-white shadow-lg border-2 border-${platformColor}`}
    >
      {/* Header unificado */}
      <div className="flex items-center mb-4">
        <img
          src={profile?.avatar}
          alt="Avatar"
          className={`w-15 h-15 rounded-full mr-4 border-2 border-${platformColor}`}
        />
        <div className="flex-1">
          <h3 className={`m-0 mb-1 text-${platformColor}`}>
            {profile.displayName}
            {profile.verified && <span className="text-blue-400 ml-2">✓</span>}
          </h3>
          <p className="m-0 text-gray-600">@{profile.username}</p>
          <span
            className={`text-xs text-white px-2 py-0.5 rounded-xl bg-${platformColor}`}
          >
            {adapter?.getPlatformName()}
          </span>
        </div>
      </div>

      {/* Bio unificada */}
      <p className="text-gray-700 mb-4 italic text-center">"{profile.bio}"</p>

      {/* Métricas unificadas */}
      <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-md">
        <div className="text-center">
          <div className={`text-xl font-bold text-${platformColor}`}>
            {profile.metrics.primary.value.toLocaleString()}
          </div>
          <div className="text-xs text-gray-600">
            {profile.metrics.primary.label}
          </div>
        </div>
        <div className="text-center">
          <div className={`text-xl font-bold text-${platformColor}`}>
            {profile.metrics.secondary.value.toLocaleString()}
          </div>
          <div className="text-xs text-gray-600">
            {profile.metrics.secondary.label}
          </div>
        </div>
        <div className="text-center">
          <div className={`text-xl font-bold text-${platformColor}`}>
            {profile.metrics.tertiary.value.toLocaleString()}
          </div>
          <div className="text-xs text-gray-600">
            {profile.metrics.tertiary.label}
          </div>
        </div>
      </div>

      {/* Información adicional unificada */}
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <strong>📧 Email:</strong> {profile.email}
        </div>
        <div>
          <strong>📍 Ubicación:</strong> {profile.location}
        </div>
        <div>
          <strong>📅 Registro:</strong> {profile.joinDate}
        </div>
        <div>
          <strong>🔗 Seguidores:</strong> {profile.followers.toLocaleString()}
        </div>

        {Object.entries(profile.additionalInfo).map(([key, value]) => (
          <div key={key}>
            <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{" "}
            {value}
          </div>
        ))}
      </div>
    </div>
  )
}

export default UnifiedProfileCard
