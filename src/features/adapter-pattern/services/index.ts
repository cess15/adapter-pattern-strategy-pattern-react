// Servicios que simulan diferentes APIs con estructuras de datos completamente diferentes

import type {
  GitHubUser,
  LinkedInProfile,
  ProfileData,
  TwitterUser,
} from "@/core/models"
import { ProfileAdapterFactory } from "@/features/adapter-pattern/factories/ProfileAdapterFactory"

// API de GitHub (estructura específica)
export const githubAPI = {
  async getUser(username: string): Promise<GitHubUser> {
    // Simulamos respuesta de GitHub API
    await new Promise((resolve) => setTimeout(resolve, 800))
    return {
      id: 12345,
      login: username,
      avatar_url: `https://github.com/${username}.png`,
      name: `${username.charAt(0).toUpperCase()}${username.slice(1)} Developer`,
      company: "Tech Corp",
      location: "San Francisco, CA",
      email: `${username}@github.com`,
      bio: "Full-stack developer passionate about open source",
      public_repos: Math.floor(Math.random() * 100),
      followers: Math.floor(Math.random() * 1000),
      following: Math.floor(Math.random() * 200),
      created_at: "2018-03-15T10:30:00Z",
    }
  },
}

// API de LinkedIn (estructura completamente diferente)
export const linkedInAPI = {
  async getProfile(username: string): Promise<LinkedInProfile> {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return {
      profileId: `linkedin_${Date.now()}`,
      displayName: `${username.charAt(0).toUpperCase()}${username.slice(1)} Professional`,
      profilePicture: `https://linkedin.com/in/${username}/picture`,
      headline: "Senior Software Engineer | React Specialist",
      verified: true,
      currentPosition: {
        title: "Senior Developer",
        companyName: "Innovation Labs",
      },
      contactInfo: {
        emailAddress: `${username}@linkedin.com`,
      },
      summary: "Experienced developer with expertise in React and TypeScript",
      connections: Math.floor(Math.random() * 500) + 100,
      experience: [
        {
          title: "Senior Developer",
          company: "Innovation Labs",
          duration: "2 años",
        },
        {
          title: "Full Stack Developer",
          company: "StartupCorp",
          duration: "1.5 años",
        },
      ],
      registrationDate: "2019-08-20",
    }
  },
}

// API de Twitter/X (otra estructura diferente)
export const twitterAPI = {
  async getUser(username: string): Promise<TwitterUser> {
    await new Promise((resolve) => setTimeout(resolve, 600))
    return {
      user_id: `twitter_${Date.now()}`,
      username: username,
      display_name: `@${username}`,
      profile_image_url: `https://twitter.com/${username}/photo`,
      description: "React developer sharing coding tips and tutorials",
      location: "Remote",
      url: `https://portfolio.${username}.dev`,
      protected: false,
      verified: Math.random() > 0.7,
      followers_count: Math.floor(Math.random() * 5000),
      following_count: Math.floor(Math.random() * 1000),
      tweet_count: Math.floor(Math.random() * 10000),
      listed_count: Math.floor(Math.random() * 50),
      created_at: "2020-01-15T14:23:00.000Z",
      public_metrics: {
        followers_count: Math.floor(Math.random() * 5000),
        following_count: Math.floor(Math.random() * 1000),
        tweet_count: Math.floor(Math.random() * 10000),
        listed_count: Math.floor(Math.random() * 50),
      },
    }
  },
}

// Función simple que usa la transformación unificada
export const fetchProfile = async ({
  platform,
  username,
}: { platform: string; username: string }) => {
  try {
    // Obtener el adaptador
    const adapter = ProfileAdapterFactory.getAdapter(platform)
    if (!adapter) {
      throw new Error("Plataforma no soportada")
    }

    // Obtener datos de la API específica
    let data: ProfileData = null
    switch (platform) {
      case "github":
        data = await githubAPI.getUser(username)
        break
      case "linkedin":
        data = await linkedInAPI.getProfile(username)
        break
      case "twitter":
        data = await twitterAPI.getUser(username)
        break
      default:
        throw new Error("API no disponible")
    }

    // ¡El adaptador transforma los datos automáticamente!
    const unifiedProfile = adapter.transform(data)

    return { loading: false, profile: unifiedProfile, error: null, platform }
  } catch (error) {
    return {
      loading: false,
      profile: null,
      error: error instanceof Error ? error.message : "Error desconocido",
      platform,
    }
  }
}
