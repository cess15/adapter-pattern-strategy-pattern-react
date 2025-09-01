import type { UnifiedProfile } from "@/core/models"

// Adaptador base
export abstract class ProfileAdapter {
  abstract transform(data: unknown): UnifiedProfile
  abstract getPlatformName(): string
  abstract getPlatformColor(): string
}
