import type { GitHubUser, UnifiedProfile } from "@/core/models"
import { ProfileAdapter } from "@/features/adapter-pattern/adapters/ProfileAdapter"

export class GitHubProfileAdapter extends ProfileAdapter {
  transform(data: GitHubUser): UnifiedProfile {
    return {
      id: data.id.toString(),
      username: data.login,
      displayName: data.name || data.login,
      avatar: data.avatar_url,
      bio: data.bio || "Sin biografía disponible",
      email: data.email || "Email no disponible",
      location: data.location || "Ubicación no especificada",
      followers: data.followers,
      following: data.following,
      joinDate: new Date(data.created_at).toLocaleDateString("es-ES"),
      platform: "github",
      verified: false, // GitHub no tiene verificación como Twitter
      metrics: {
        primary: { label: "Repositorios", value: data.public_repos },
        secondary: { label: "Seguidores", value: data.followers },
        tertiary: { label: "Siguiendo", value: data.following },
      },
      additionalInfo: {
        empresa: data.company || "No especificada",
        tipo: "Desarrollador",
        plataforma: "GitHub",
      },
    }
  }

  getPlatformName(): string {
    return "GitHub"
  }

  getPlatformColor(): string {
    return "gray-800"
  }
}
