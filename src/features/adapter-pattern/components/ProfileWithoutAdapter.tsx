// Ejemplo SIN Adapter Pattern - Manejo directo de diferentes estructuras de datos de APIs

import type {
  GitHubUser,
  LinkedInProfile,
  ProfileData,
  TwitterUser,
} from "@/core/models"
import {
  githubAPI,
  linkedInAPI,
  twitterAPI,
} from "@/features/adapter-pattern/services"
import { useState } from "react"

interface ProfileState {
  loading: boolean
  data: ProfileData
  error: string | null
  platform: string | null
}

export const ProfileWithoutAdapter = () => {
  const [profileState, setProfileState] = useState<ProfileState>({
    loading: false,
    data: null,
    error: null,
    platform: null,
  })

  // El componente debe conocer todas las estructuras de datos diferentes
  const fetchProfile = async (platform: string, username: string) => {
    setProfileState({ loading: true, data: null, error: null, platform })

    try {
      let data: ProfileData = null

      // Lógica condicional compleja para cada plataforma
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
          throw new Error("Plataforma no soportada")
      }

      setProfileState({ loading: false, data, error: null, platform })
    } catch (error) {
      setProfileState({
        loading: false,
        data: null,
        error: error instanceof Error ? error.message : "Error desconocido",
        platform,
      })
    }
  }

  // Función de renderizado compleja que debe conocer todas las estructuras
  const renderProfile = () => {
    if (!profileState.data) return null

    // El componente debe conocer la estructura específica de cada API
    switch (profileState.platform) {
      case "github": {
        const githubData = profileState.data as GitHubUser
        return (
          <div className="border-2 border-gray-800 rounded-lg p-5 bg-white shadow-lg">
            <div className="flex items-center mb-4">
              <img
                src={githubData.avatar_url}
                alt="Avatar"
                className="w-15 h-15 rounded-full mr-4 border-2 border-gray-800"
              />
              <div className="flex-1">
                <h3 className="m-0 mb-1 text-gray-800">
                  {githubData.name || githubData.login}
                </h3>
                <p className="m-0 text-gray-600">@{githubData.login}</p>
                <span className="text-xs text-white px-2 py-0.5 rounded-xl bg-gray-800">
                  GitHub
                </span>
              </div>
            </div>
            <p className="text-gray-700 mb-4 italic text-center">
              "{githubData.bio}"
            </p>
            <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-md">
              <div className="text-center">
                <div className="text-xl font-bold text-gray-800">
                  {githubData.public_repos}
                </div>
                <div className="text-xs text-gray-600">Repositorios</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-800">
                  {githubData.followers}
                </div>
                <div className="text-xs text-gray-600">Seguidores</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-800">
                  {githubData.following}
                </div>
                <div className="text-xs text-gray-600">Siguiendo</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <strong>📧 Email:</strong> {githubData.email || "N/A"}
              </div>
              <div>
                <strong>📍 Ubicación:</strong> {githubData.location || "N/A"}
              </div>
              <div>
                <strong>📅 Registro:</strong>{" "}
                {new Date(githubData.created_at).toLocaleDateString("es-ES")}
              </div>
              <div>
                <strong>🔗 Seguidores:</strong>{" "}
                {githubData.followers.toLocaleString()}
              </div>
              <div>
                <strong>Empresa:</strong> {githubData.company || "N/A"}
              </div>
              <div>
                <strong>Tipo:</strong> Desarrollador
              </div>
              <div>
                <strong>Plataforma:</strong> GitHub
              </div>
            </div>
          </div>
        )
      }

      case "linkedin": {
        const linkedinData = profileState.data as LinkedInProfile
        return (
          <div className="border-2 border-blue-700 rounded-lg p-5 bg-white shadow-lg">
            <div className="flex items-center mb-4">
              <img
                src={linkedinData.profilePicture}
                alt="Avatar"
                className="w-15 h-15 rounded-full mr-4 border-2 border-blue-700"
              />
              <div className="flex-1">
                <h3 className="m-0 mb-1 text-blue-700">
                  {linkedinData.displayName}
                  {linkedinData.verified && (
                    <span className="text-blue-400 ml-2"> ✓</span>
                  )}
                </h3>
                <p className="m-0 text-gray-600">
                  @{linkedinData.displayName.toLowerCase().replace(/\s+/g, "")}
                </p>
                <span className="text-xs text-white px-2 py-0.5 rounded-xl bg-blue-700">
                  LinkedIn
                </span>
              </div>
            </div>
            <p className="text-gray-700 mb-4 italic text-center">
              "{linkedinData.summary}"
            </p>
            <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-md">
              <div className="text-center">
                <div className="text-xl font-bold text-blue-700">
                  {linkedinData.connections}
                </div>
                <div className="text-xs text-gray-600">Conexiones</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-blue-700">
                  {linkedinData.experience.length}
                </div>
                <div className="text-xs text-gray-600">Experiencias</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-blue-700">
                  {Math.floor(Math.random() * 10) + 1}
                </div>
                <div className="text-xs text-gray-600">Años Exp.</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <strong>📧 Email:</strong>{" "}
                {linkedinData.contactInfo.emailAddress}
              </div>
              <div>
                <strong>📧 Cargo:</strong> {linkedinData.currentPosition.title}
              </div>
              <div>
                <strong>📅 Registro:</strong>{" "}
                {new Date(linkedinData.registrationDate).toLocaleDateString(
                  "es-ES",
                )}
              </div>
              <div>
                <strong>🔗 Seguidores:</strong>{" "}
                {linkedinData.connections.toLocaleString()}
              </div>
              <div>
                <strong>Empresa:</strong>{" "}
                {linkedinData.currentPosition.companyName}
              </div>
              <div>
                <strong>Puesto:</strong> {linkedinData.currentPosition.title}
              </div>
              <div>
                <strong>Plataforma:</strong> LinkedIn
              </div>
            </div>
          </div>
        )
      }

      case "twitter": {
        const twitterData = profileState.data as TwitterUser
        return (
          <div className="border-2 border-sky-500 rounded-lg p-5 bg-white shadow-lg">
            <div className="flex items-center mb-4">
              <img
                src={twitterData.profile_image_url}
                alt="Avatar"
                className="w-15 h-15 rounded-full mr-4 border-2 border-sky-500"
              />
              <div className="flex-1">
                <h3 className="m-0 mb-1 text-sky-500">
                  {twitterData.display_name}
                  {twitterData.verified && (
                    <span className="text-blue-400 ml-2"> ✓</span>
                  )}
                </h3>
                <p className="m-0 text-gray-600">@{twitterData.username}</p>
                <span className="text-xs text-white px-2 py-0.5 rounded-xl bg-sky-500">
                  Twitter/X
                </span>
              </div>
            </div>
            <p className="text-gray-700 mb-4 italic text-center">
              "{twitterData.description}"
            </p>
            <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-md">
              <div className="text-center">
                <div className="text-xl font-bold text-sky-500">
                  {twitterData.public_metrics.tweet_count.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600">Tweets</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-sky-500">
                  {twitterData.public_metrics.followers_count.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600">Seguidores</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-sky-500">
                  {twitterData.public_metrics.following_count.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600">Siguiendo</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <strong>📧 Email:</strong> Email privado
              </div>
              <div>
                <strong>📍 Ubicación:</strong> {twitterData.location}
              </div>
              <div>
                <strong>📅 Registro:</strong>{" "}
                {new Date(twitterData.created_at).toLocaleDateString("es-ES")}
              </div>
              <div>
                <strong>🔗 Seguidores:</strong>{" "}
                {twitterData.public_metrics.followers_count.toLocaleString()}
              </div>
              <div>
                <strong>Listas: </strong>
                {twitterData.public_metrics.listed_count.toLocaleString()}
              </div>
              <div>
                <strong>Verificado: </strong>
                {twitterData.verified ? "Sí" : "No"}
              </div>
              <div>
                <strong>Plataforma: </strong>
                Twitter/X
              </div>
            </div>
          </div>
        )
      }

      default:
        return <div>Plataforma no soportada</div>
    }
  }

  return (
    <div className="p-5 border-2 border-red-500 rounded-lg m-2.5">
      <h2 className="text-red-500">❌ Sin Adapter Pattern</h2>
      <p className="text-gray-600 text-sm">
        Transformación de datos directa en el componente
      </p>

      <div className="mb-5">
        <h4>Buscar Perfil de Usuario</h4>
        <div className="flex gap-2.5 flex-wrap mb-2.5">
          <button
            type="button"
            onClick={() => fetchProfile("github", "cess15")}
            disabled={profileState.loading}
            className={`px-4 py-2.5 text-white border-none rounded transition-colors ${
              profileState.loading
                ? "cursor-not-allowed opacity-60 bg-gray-800"
                : "cursor-pointer bg-gray-800 hover:bg-gray-900"
            }`}
          >
            GitHub
          </button>

          <button
            type="button"
            onClick={() => fetchProfile("linkedin", "cess15")}
            disabled={profileState.loading}
            className={`px-4 py-2.5 text-white border-none rounded transition-colors ${
              profileState.loading
                ? "cursor-not-allowed opacity-60 bg-blue-700"
                : "cursor-pointer bg-blue-700 hover:bg-blue-800"
            }`}
          >
            LinkedIn
          </button>

          <button
            type="button"
            onClick={() => fetchProfile("twitter", "cess15")}
            disabled={profileState.loading}
            className={`px-4 py-2.5 text-white border-none rounded transition-colors ${
              profileState.loading
                ? "cursor-not-allowed opacity-60 bg-sky-500"
                : "cursor-pointer bg-sky-500 hover:bg-sky-600"
            }`}
          >
            Twitter/X
          </button>
        </div>
      </div>

      {profileState.loading && (
        <div className="p-5 text-center text-gray-600 italic">
          🔄 Cargando perfil de {profileState.platform}...
        </div>
      )}

      {profileState.error && (
        <div className="bg-red-100 text-red-800 p-4 rounded mt-2.5">
          ❌ Error: {profileState.error}
        </div>
      )}

      {renderProfile()}

      <div className="mt-5 text-xs text-gray-600">
        <strong>⚠️ Problemas de esta implementación:</strong>
        <ul className="my-1 pl-5">
          <li>El componente conoce todas las estructuras de datos</li>
          <li>Lógica de transformación mezclada con renderizado</li>
          <li>Código condicional complejo (switch/case)</li>
          <li>Difícil agregar nuevas plataformas</li>
          <li>Función de renderizado muy extensa</li>
          <li>Violación del principio de responsabilidad única</li>
        </ul>
      </div>
    </div>
  )
}
