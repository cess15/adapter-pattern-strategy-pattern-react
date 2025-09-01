import type { TwitterUser, UnifiedProfile } from "@/core/models"
import { ProfileAdapter } from "@/features/adapter-pattern/adapters/ProfileAdapter"

export class TwitterProfileAdapter extends ProfileAdapter {
  transform(data: TwitterUser): UnifiedProfile {
    return {
      id: data.user_id,
      username: data.username,
      displayName: data.display_name,
      avatar: data.profile_image_url,
      bio: data.description,
      email: "Email privado", // Twitter no expone emails
      location: data.location || "No especificada",
      followers: data.public_metrics.followers_count,
      following: data.public_metrics.following_count,
      joinDate: new Date(data.created_at).toLocaleDateString("es-ES"),
      platform: "twitter",
      verified: data.verified,
      metrics: {
        primary: { label: "Tweets", value: data.public_metrics.tweet_count },
        secondary: {
          label: "Seguidores",
          value: data.public_metrics.followers_count,
        },
        tertiary: {
          label: "Siguiendo",
          value: data.public_metrics.following_count,
        },
      },
      additionalInfo: {
        listas: data.public_metrics.listed_count.toString(),
        verificado: data.verified ? "Sí" : "No",
        plataforma: "Twitter/X",
      },
    }
  }

  getPlatformName(): string {
    return "Twitter/X"
  }

  getPlatformColor(): string {
    return "sky-500"
  }
}
