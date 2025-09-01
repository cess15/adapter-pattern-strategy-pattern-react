import type { UnifiedProfile } from "@/core/models"
import { ProfileAdapterFactory } from "@/features/adapter-pattern/factories/ProfileAdapterFactory"
import type { DisplayStrategy } from "@/features/strategy-pattern/constants"

// Estrategia: Vista de Tarjeta Compacta
export class CompactCardStrategy implements DisplayStrategy {
  render(profile: UnifiedProfile): React.JSX.Element {
    const adapter = ProfileAdapterFactory.getAdapter(profile.platform)
    const color = adapter?.getPlatformColor() || "#666"

    return (
      <div
        className={`max-w-[400px] flex items-center p-4 border-2 border-${color} rounded-lg shadow-sm bg-white`}
      >
        <img
          src={profile.avatar}
          alt="Avatar"
          className="w-[50px] h-[50px] rounded-full mr-4"
        />
        <div className="flex flex-col">
          <h4 className={`m-0 mb-1 text-${color}`}>
            {profile.displayName}
            {profile.verified && <span className="text-[#1da1f2]"> ✓</span>}
          </h4>
          <p className="m-0 mb-1 text-[12px] text-[#666]">
            @{profile.username} • {adapter?.getPlatformName()}
          </p>
          <div className="text-[11px] text-[#888]">
            {profile.metrics.secondary.value.toLocaleString()}{" "}
            {profile.metrics.secondary.label}
          </div>
        </div>
      </div>
    )
  }

  getName(): string {
    return "Tarjeta Compacta"
  }

  getDescription(): string {
    return "Vista minimalista ideal para listas"
  }
}
