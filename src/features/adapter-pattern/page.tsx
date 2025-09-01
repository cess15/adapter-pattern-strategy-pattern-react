import { ProfileWithAdapter } from "@/features/adapter-pattern/components/ProfileWithAdapter"
import { ProfileWithoutAdapter } from "@/features/adapter-pattern/components/ProfileWithoutAdapter"

const AdapterPage = () => {
  return (
    <>
      <h2 className="text-2xl font-bold text-red-600 mb-5 text-center border-b-2 pb-2">
        🔄 Adapter Pattern: Transformación de Datos de APIs
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ProfileWithoutAdapter />
        <ProfileWithAdapter />
      </div>
    </>
  )
}
export default AdapterPage
