import type { DisplayStrategy } from "@/features/strategy-pattern/constants"
import { AnalyticsViewStrategy } from "@/features/strategy-pattern/strategies/AnalyticsViewStrategy"
import { CompactCardStrategy } from "@/features/strategy-pattern/strategies/CompactCardStrategy"
import { DetailedViewStrategy } from "@/features/strategy-pattern/strategies/DetailViewStrategy"

// Factory para gestionar estrategias
export const DisplayStrategyFactory = {
  strategies: new Map<string, DisplayStrategy>([
    ["compact", new CompactCardStrategy()],
    ["detailed", new DetailedViewStrategy()],
    ["analytics", new AnalyticsViewStrategy()],
  ]),

  getStrategy(type: string): DisplayStrategy | null {
    return DisplayStrategyFactory.strategies.get(type) || null
  },

  getAllStrategies(): Array<{ key: string; strategy: DisplayStrategy }> {
    return Array.from(DisplayStrategyFactory.strategies.entries()).map(
      ([key, strategy]) => ({
        key,
        strategy,
      }),
    )
  },

  addStrategy(type: string, strategy: DisplayStrategy): void {
    DisplayStrategyFactory.strategies.set(type, strategy)
  },
}
