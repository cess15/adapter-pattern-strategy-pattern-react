import type { LinkedInProfile, UnifiedProfile } from "@/core/models"
import { ProfileAdapter } from "@/features/adapter-pattern/adapters/ProfileAdapter"

export class LinkedInProfileAdapter extends ProfileAdapter {
  transform(data: LinkedInProfile): UnifiedProfile {
    return {
      id: data.profileId,
      username: data.displayName.toLowerCase().replace(/\s+/g, ""),
      displayName: data.displayName,
      avatar: data.profilePicture,
      bio: data.summary,
      email: data.contactInfo.emailAddress,
      location: "Profesional", // LinkedIn no siempre expone ubicación
      followers: data.connections,
      following: 0, // LinkedIn no expone "siguiendo" de la misma manera
      joinDate: new Date(data.registrationDate).toLocaleDateString("es-ES"),
      platform: "linkedin",
      verified: true, // Asumimos que los perfiles de LinkedIn están "verificados"
      metrics: {
        primary: { label: "Conexiones", value: data.connections },
        secondary: { label: "Experiencias", value: data.experience.length },
        tertiary: {
          label: "Años Exp.",
          value: Math.floor(Math.random() * 10) + 1,
        },
      },
      additionalInfo: {
        empresa: data.currentPosition.companyName,
        puesto: data.currentPosition.title,
        plataforma: "LinkedIn",
      },
    }
  }

  getPlatformName(): string {
    return "LinkedIn"
  }

  getPlatformColor(): string {
    return "blue-700"
  }
}
