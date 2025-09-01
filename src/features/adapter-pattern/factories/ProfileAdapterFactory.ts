import { GitHubProfileAdapter } from "@/features/adapter-pattern/adapters/GitHubProfileAdapter"
import { LinkedInProfileAdapter } from "@/features/adapter-pattern/adapters/LinkedInProfileAdapter"
import type { ProfileAdapter } from "@/features/adapter-pattern/adapters/ProfileAdapter"
import { TwitterProfileAdapter } from "@/features/adapter-pattern/adapters/TwitterProfileAdapter"

export const ProfileAdapterFactory = (() => {
  const adapters = new Map<string, ProfileAdapter>([
    ["github", new GitHubProfileAdapter()],
    ["linkedin", new LinkedInProfileAdapter()],
    ["twitter", new TwitterProfileAdapter()],
  ])

  function getAdapter(platform: string): ProfileAdapter | null {
    return adapters.get(platform) || null
  }

  function getAllAdapters(): Array<{ key: string; adapter: ProfileAdapter }> {
    return Array.from(adapters.entries()).map(([key, adapter]) => ({
      key,
      adapter,
    }))
  }

  function addAdapter(platform: string, adapter: ProfileAdapter): void {
    adapters.set(platform, adapter)
  }

  return {
    getAdapter,
    getAllAdapters,
    addAdapter,
  }
})()
