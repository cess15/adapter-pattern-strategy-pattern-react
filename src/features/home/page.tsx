import Header from "@/core/components/layouts/header"
import AdapterPage from "@/features/adapter-pattern/page"
import StrategyPatternPage from "@/features/strategy-pattern/page"

const Home = () => {
  return (
    <>
      <div className="max-w-[1400px] mx-auto py-2">
        <Header />
        <section className="mb-5">
          <AdapterPage />
        </section>
        <section className="mb-5">
          <StrategyPatternPage />
        </section>
      </div>
    </>
  )
}
export default Home
