const Header = () => {
  return (
    <header className="text-center mb-8 text-white">
      <h1 className="text-gray-800 mb-2 text-3xl font-bold">
        🎨 Patrones de Diseño en React: Más Allá de los Hooks
      </h1>
      <p className="text-gray-800 mb-5 text-lg">
        Transformación de Datos y Comportamientos de UI
      </p>
      <div className="flex justify-center gap-5 text-sm text-gray-600">
        <span>
          🔄 <strong>Adapter Pattern:</strong> Transformación de datos
        </span>
        <span>
          🎯 <strong>Strategy Pattern:</strong> Comportamientos de UI
        </span>
      </div>
    </header>
  )
}

export default Header
