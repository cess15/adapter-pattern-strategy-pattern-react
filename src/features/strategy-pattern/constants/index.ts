import type { UnifiedProfile } from "@/core/models"

// Interfaz para las estrategias de visualización
export interface DisplayStrategy {
  render(profile: UnifiedProfile): React.JSX.Element
  getName(): string
  getDescription(): string
}
