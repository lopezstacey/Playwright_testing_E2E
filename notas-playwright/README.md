# Gestor Empresarial de Notas

Aplicación web para crear, gestionar y eliminar notas con diferentes colores e iconos. Incluye pruebas automatizadas con Playwright.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalados:

- **Node.js** (versión 14 o superior) - [Descargar](https://nodejs.org/)
- **VS Code** - [Descargar](https://code.visualstudio.com/)
- **Extensión Live Server** para VS Code

## 🚀 Instalación y Configuración

### 1. Clonar o descargar el proyecto

```bash
cd tu-carpeta-del-proyecto
```

### 2. Instalar dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Esto instalará Playwright y sus dependencias necesarias.

### 3. Instalar extensión Live Server en VS Code

Para servir la aplicación web localmente:

**Opción A: A través de VS Code (recomendado)**
1. Abre VS Code
2. Ve a la pestaña **Extensiones** (Ctrl+Shift+X / Cmd+Shift+X)
3. Busca "Live Server"
4. Instala la extensión oficial de Ritwick Dey (la más popular)

**Opción B: Desde línea de comandos**
```bash
code --install-extension ritwickdey.liveserver
```

## 💻 Cómo Ejecutar la Aplicación

### Activar Live Server (Go Live)

1. Abre el archivo `index.html` en VS Code
2. Haz clic derecho sobre el archivo y selecciona **"Open with Live Server"**
   - O usa el atajo: `Alt+L` `Alt+O`
   - O usa el botón "Go Live" en la esquina inferior derecha de VS Code (debería decir "Port: 5500")

3. Tu navegador se abrirá automáticamente en `http://127.0.0.1:5500`

La aplicación ya estará funcionando. Ahora puedes:
- ✍️ Escribir el título de la nota
- 📝 Escribir el contenido de la nota
- 🎨 Seleccionar un color (Azul, Verde, Rosado)
- 😊 Seleccionar un ícono (📝, ⭐, 🔥)
- 💾 Hacer clic en "Guardar Nota"

Las notas se guardan automáticamente en el navegador.

## 🧪 Cómo Ejecutar las Pruebas

### Requisito previo
Asegúrate de que Live Server esté activo (ejecutando en `http://127.0.0.1:5500`)

### Ejecutar los tests

En una terminal nueva, ejecuta:

```bash
npx playwright test
```

### Ejecutar tests con más detalles

Para ver la ejecución de los tests paso a paso:

```bash
npx playwright test --headed
```

### Ejecutar un test específico

```bash
npx playwright test tests/notas.spec.js
```

## 📁 Estructura del Proyecto

```
notas-playwright/
├── index.html              # Página principal de la aplicación
├── script.js               # Lógica de JavaScript (crear, guardar, eliminar notas)
├── style.css               # Estilos CSS de la aplicación
├── package.json            # Configuración del proyecto y dependencias
├── playwright.config.js    # Configuración de Playwright para tests
├── tests/
│   └── notas.spec.js       # Tests automatizados de la aplicación
├── test-results/           # Resultados de las pruebas (generado automáticamente)
└── README.md              # Este archivo
```

## 🔧 Funcionalidades

- ✅ Crear notas con título, contenido, color e ícono
- ✅ Guardar notas en localStorage (persisten al recargar la página)
- ✅ Eliminar notas individuales
- ✅ Cambiar colores de las notas
- ✅ Seleccionar iconos personalizados
- ✅ Tests automatizados con Playwright

## 📖 Guía Rápida de Pruebas

Los tests incluyen:

1. **Crear una nota** - Verifica que una nueva nota se cree correctamente
2. **Persistencia de datos** - Confirma que las notas se guardan después de recargar
3. **Aplicar colores** - Valida que los colores se apliquen correctamente
4. **Eliminar notas** - Prueba la funcionalidad de eliminar notas

## ⚙️ Solución de Problemas

### Los tests fallan diciendo que no pueden conectar a `http://127.0.0.1:5500`

**Solución:** Asegúrate de que Live Server esté activo:
1. Haz clic en "Go Live" en la esquina inferior derecha de VS Code
2. Verifica que el puerto sea 5500 (debería mostrar "Port: 5500")

### La extensión Live Server no aparece en VS Code

**Solución:** Instálala manualmente:
1. Ve a Extensiones (Ctrl+Shift+X)
2. Busca "Live Server" de Ritwick Dey
3. Haz clic en Instalar

### Las notas no se guardan

**Solución:** El navegador debe permitir localStorage:
1. Limpia el caché del navegador
2. Asegúrate de que JavaScript esté habilitado
3. Recarga la página (F5 o Ctrl+R)

## 📝 Notas Importantes

- Las notas se almacenan en **localStorage** del navegador, no en un servidor
- Si limpias los datos del navegador, se perderán todas las notas
- Los tests limpian localStorage automáticamente antes de cada prueba
- Playwright debe estar en modo visible (headless: false) para ver la ejecución

## 🎓 Autor

Grupo 2
---

**¡Listo para usar! Si tienes dudas, revisa esta guía nuevamente.** 🚀
