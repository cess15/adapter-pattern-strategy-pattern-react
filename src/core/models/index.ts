// Interfaz unificada para perfiles de usuario (independiente de la fuente)
export interface UnifiedProfile {
  id: string
  username: string
  displayName: string
  avatar: string
  bio: string
  email: string
  location: string
  followers: number
  following: number
  joinDate: string
  platform: "github" | "linkedin" | "twitter"
  verified: boolean
  metrics: {
    primary: { label: string; value: number }
    secondary: { label: string; value: number }
    tertiary: { label: string; value: number }
  }
  additionalInfo: Record<string, string>
}

export interface GitHubUser {
  id: number
  login: string
  avatar_url: string
  name: string
  company: string
  location: string
  email: string
  bio: string
  public_repos: number
  followers: number
  following: number
  created_at: string
}

export interface LinkedInProfile {
  profileId: string
  displayName: string
  profilePicture: string
  headline: string
  verified: boolean
  currentPosition: {
    title: string
    companyName: string
  }
  contactInfo: {
    emailAddress: string
  }
  summary: string
  connections: number
  experience: Array<{
    title: string
    company: string
    duration: string
  }>
  registrationDate: string
}

export interface TwitterUser {
  user_id: string
  username: string
  display_name: string
  profile_image_url: string
  description: string
  location: string
  url: string
  protected: boolean
  verified: boolean
  followers_count: number
  following_count: number
  tweet_count: number
  listed_count: number
  created_at: string
  public_metrics: {
    followers_count: number
    following_count: number
    tweet_count: number
    listed_count: number
  }
}

export type ProfileData = GitHubUser | LinkedInProfile | TwitterUser | null
