import type { UnifiedProfile } from "@/core/models"
import { ProfileAdapterFactory } from "@/features/adapter-pattern/factories/ProfileAdapterFactory"
import type { DisplayStrategy } from "@/features/strategy-pattern/constants"

// Estrategia: Vista de Dashboard/Analytics
export class AnalyticsViewStrategy implements DisplayStrategy {
  render(profile: UnifiedProfile): React.JSX.Element {
    const adapter = ProfileAdapterFactory.getAdapter(profile.platform)
    const color = adapter?.getPlatformColor() || "#666"

    // Calculamos algunos "insights" basicos
    const engagementRate = (
      (profile.followers / Math.max(profile.following, 1)) *
      100
    ).toFixed(1)
    const popularityScore = Math.min(
      100,
      profile.followers / 100 + profile.metrics.primary.value / 10,
    )

    return (
      <div
        className={`p-5 border-2 border-${color} rounded-lg bg-white shadow-lg max-w-[500px]`}
      >
        <div className="flex flex-row items-center mb-5">
          <img
            src={profile.avatar}
            alt="Avatar"
            className="w-[60px] h-[60px] rounded-full mr-4"
          />
          <div>
            <h3 className={`m-0 mb-1 text-${color}`}>
              Analytics: {profile.displayName}
            </h3>
            <p className="m-0 text-gray-600">
              {adapter?.getPlatformName()} • @{profile.username}
            </p>
          </div>
        </div>

        <div className="mb-5">
          <h4 className={`m-0 mb-4 text-${color}`}>📊 Métricas Clave</h4>
          {[
            profile.metrics.primary,
            profile.metrics.secondary,
            profile.metrics.tertiary,
          ].map((metric, index) => {
            const percentage = Math.min(100, (metric.value / 1000) * 100)
            return (
              <div key={index} className="mb-3">
                <div className="flex justify-between mb-1">
                  <span className="text-[12px] font-bold">{metric.label}</span>
                  <span className={`text-[12px] text-${color}`}>
                    {metric.value.toLocaleString()}
                  </span>
                </div>
                <div className="h-[6px] bg-[#e9ecef] rounded-[3px]">
                  <div
                    className={`h-full w-[${percentage}%] bg-${color} rounded-3xl transition-all`}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="p-3 rounded-xl bg-gray-200">
          <h4 className={`text-${color} m-0 mb-2`}>🎯 Insights</h4>
          <div className="text-[13px] leading-[1.5]">
            <div>
              📈 <strong>Ratio de Compromiso:</strong> {engagementRate}%
            </div>
            <div>
              ⭐ <strong>Score de Popularidad:</strong>{" "}
              {popularityScore.toFixed(0)}/100
            </div>
            <div>
              📅 <strong>Antigüedad:</strong> {profile.joinDate}
            </div>
            <div>
              🔍 <strong>Estado:</strong>{" "}
              {profile.verified ? "Verificado" : "No verificado"}
            </div>
          </div>
        </div>
      </div>
    )
  }

  getName(): string {
    return "Vista Analytics"
  }

  getDescription(): string {
    return "Dashboard con métricas e insights"
  }
}
