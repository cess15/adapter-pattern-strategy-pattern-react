# 🎯 Design Patterns Demo - React + TypeScript

Una aplicación educativa que demuestra la implementación práctica de los patrones de diseño **Adapter** y **Strategy** en React con TypeScript.

## 🚀 Características

- **Patrón Adapter**: Transformación unificada de datos de diferentes APIs
- **Patrón Strategy**: Múltiples estrategias de visualización para los mismos datos
- **TypeScript**: Tipado fuerte y mejor experiencia de desarrollo
- **React + Vite**: Desarrollo rápido con Hot Module Replacement
- **Tailwind CSS**: Estilos modernos y responsivos
- **Biome**: Linting y formateo de código

## 📋 Patrones Implementados

### 🔄 Adapter Pattern
Permite que interfaces incompatibles trabajen juntas mediante adaptadores que transforman datos de diferentes fuentes (GitHub, LinkedIn, Twitter) a un formato unificado.

**Características:**
- Transformación de datos sin modificar las APIs originales
- Interfaz unificada (`UnifiedProfile`) para todos los proveedores
- Fácil extensibilidad para nuevas plataformas
- Separación clara entre transformación y presentación

### 🎨 Strategy Pattern
Define una familia de algoritmos de visualización, los encapsula y los hace intercambiables en tiempo de ejecución.

**Estrategias disponibles:**
- **Tarjeta Compacta**: Vista minimalista ideal para listas
- **Vista Detallada**: Información completa del perfil
- **Vista Analítica**: Enfoque en métricas y estadísticas

## 🏗️ Estructura del Proyecto

```
src/
├── core/
│   ├── components/
│   │   └── layouts/           # Componentes de layout
│   └── models/                # Interfaces y tipos compartidos
├── features/
│   ├── adapter-pattern/       # Implementación del patrón Adapter
│   │   ├── adapters/          # Adaptadores específicos por plataforma
│   │   ├── components/        # Componentes React
│   │   ├── factories/         # Factory para gestionar adaptadores
│   │   └── services/          # Servicios de API simulados
│   ├── strategy-pattern/      # Implementación del patrón Strategy
│   │   ├── components/        # Componentes React
│   │   ├── constants/         # Interfaces y constantes
│   │   ├── factories/         # Factory para gestionar estrategias
│   │   └── strategies/        # Estrategias de visualización
│   └── home/                  # Página principal
```

## 🛠️ Tecnologías Utilizadas

- **React 18.3.1** - Biblioteca de interfaz de usuario
- **TypeScript ~5.6.2** - Superset tipado de JavaScript
- **Vite 5.4.10** - Herramienta de construcción y desarrollo
- **Tailwind CSS 4.1.8** - Framework CSS utilitario
- **Biome 1.9.4** - Linter y formateador rápido

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]
cd adapter-pattern

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

### Scripts Disponibles
```bash
npm run dev          # Inicia el servidor de desarrollo
npm run build        # Construye la aplicación para producción
npm run preview      # Previsualiza la construcción de producción
npm run biome:format # Formatea el código
npm run biome:check  # Verifica y corrige problemas de código
npm run biome:lint   # Ejecuta el linter
```

## 🎓 Conceptos Demostrados

### Sin Patrón vs Con Patrón
La aplicación muestra claramente las diferencias entre:

**❌ Sin Adapter Pattern:**
- Lógica de transformación mezclada con renderizado
- Código condicional complejo (switch/case)
- Difícil mantenimiento y extensibilidad
- Violación del principio de responsabilidad única

**✅ Con Adapter Pattern:**
- Transformación de datos separada de la presentación
- Interfaz unificada para todos los proveedores
- Código limpio y mantenible
- Fácil extensibilidad

### Principios SOLID Aplicados
- **Single Responsibility**: Cada adaptador/estrategia tiene una responsabilidad específica
- **Open/Closed**: Extensible para nuevos adaptadores/estrategias sin modificar código existente
- **Liskov Substitution**: Todos los adaptadores/estrategias son intercambiables
- **Interface Segregation**: Interfaces específicas y cohesivas
- **Dependency Inversion**: Dependencias sobre abstracciones, no implementaciones concretas

## 👨‍💻 Autor

Desarrollado como proyecto educativo para demostrar la implementación práctica de patrones de diseño en aplicaciones React modernas.
