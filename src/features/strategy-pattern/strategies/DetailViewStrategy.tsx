import type { UnifiedProfile } from "@/core/models"
import { ProfileAdapterFactory } from "@/features/adapter-pattern/factories/ProfileAdapterFactory"
import type { DisplayStrategy } from "@/features/strategy-pattern/constants"

// Estrategia: Vista Detallada
export class DetailedViewStrategy implements DisplayStrategy {
  render(profile: UnifiedProfile): React.JSX.Element {
    const adapter = ProfileAdapterFactory.getAdapter(profile.platform)
    const color = adapter?.getPlatformColor() || "#666"

    return (
      <div
        className={`p-5 border-2 border-${color} rounded-lg m-2 shadow-lg max-w-[600px] bg-white`}
      >
        <div className="text-center mb-5">
          <img
            src={profile.avatar}
            alt="Avatar"
            className="w-[80px] h-[80px] rounded-full border-3 border-${color} mb-2"
          />
          <h2 className={`m-0 mb-1 text-${color}`}>
            {profile.displayName}
            {profile.verified && <span className="text-[#1da1f2]"> ✓</span>}
          </h2>
          <p className="m-0 mb-2 text-gray-600">@{profile.username}</p>
          <span
            className={`bg-${color} text-white text-xs px-2 py-0.5 rounded-xl`}
          >
            {adapter?.getPlatformName()}
          </span>
        </div>

        <div className="mb-5 rounded-xl bg-gray-100 p-4">
          <p className="m-0 italic text-center">"{profile.bio}"</p>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-4">
          {[
            profile.metrics.primary,
            profile.metrics.secondary,
            profile.metrics.tertiary,
          ].map((metric, index) => (
            <div key={index} className="text-center p-4 bg-gray-100 rounded-lg">
              <div className={`text-[24px] font-bold text-${color}`}>
                {metric.value.toLocaleString()}
              </div>
              <div className="text-[12px] text-[#666] mt-1">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="text-[14px] leading-[1.6]">
          <div>
            <strong>📧 Email:</strong> {profile.email}
          </div>
          <div>
            <strong>📍 Ubicación:</strong> {profile.location}
          </div>
          <div>
            <strong>📅 Se unió:</strong> {profile.joinDate}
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

  getName(): string {
    return "Vista Detallada"
  }

  getDescription(): string {
    return "Vista completa con toda la información"
  }
}
