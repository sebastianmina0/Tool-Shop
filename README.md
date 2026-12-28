# Tool-Shop

Framework de pruebas end-to-end con Playwright y TypeScript para la tienda de
demostración [Practice Software Testing](https://practicesoftwaretesting.com).
Las pruebas cubren la vista de productos, búsqueda, filtros, categorías,
paginación, detalles de producto y el formulario de contacto.

## Requisitos

- Node.js (versión LTS recomendada).
- npm.
- Acceso de red al sitio de demostración.

## Instalación y ejecución

```bash
npm ci
npx playwright install chromium
npx playwright test
```

El proyecto no define scripts npm propios; los comandos se ejecutan mediante
Playwright. Para listar pruebas sin ejecutarlas:

```bash
npx playwright test --list
```

Para ejecutar un archivo específico:

```bash
npx playwright test tests/Sprint1/Sprint1-TestCases-ProductOverview.spec.ts
```

Playwright apunta al directorio `tests/` y usa Chromium de escritorio. En CI,
las pruebas pueden reintentarse dos veces y se ejecutan con un worker; en local
no hay reintentos configurados por defecto. Se recopila una traza en el primer
reintento.

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `pageObjects/` | Page objects para la página principal, categorías, contacto y detalle de producto. |
| `pageObjects/pageComponents/` | Componentes reutilizables de la página, como paginación y distintivos de calificación. |
| `utils/Fixture.ts` | Fixtures Playwright que inicializan page objects y datos aleatorios compartidos. |
| `utils/` | Opciones de categorías, marcas, ordenamiento y datos del formulario de contacto. |
| `tests/Sprint1/` | Casos de navegación, catálogo, detalle de producto y formulario de contacto. |
| `tests/Sprint2/` | Casos de búsqueda, filtros, vista de productos y paginación. |
| `tests/example.spec.ts` | Ejemplos introductorios que navegan por el sitio de documentación de Playwright. |
| `playwright.config.ts` | Configuración de ejecución local y CI. |
| `.github/workflows/playwright.yml` | Workflow de GitHub Actions que instala dependencias y navegadores y ejecuta las pruebas. |

## Organización de las pruebas

Los casos funcionales usan los fixtures exportados por `utils/Fixture.ts`.
`homePageDisplayed` abre la tienda y expone el page object principal; los demás
fixtures proporcionan page objects vinculados a la página de la prueba y
selecciones aleatorias de productos o categorías. Las interacciones de la UI se
encapsulan en `pageObjects/` para que las pruebas describan los criterios de
aceptación y sus comprobaciones.

La suite navega al sitio público de demostración y algunas pruebas esperan
respuestas de sus endpoints de productos. Por ello, su resultado depende de que
el sitio y la conexión de red estén disponibles.
