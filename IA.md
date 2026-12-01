# Uso de Inteligencia Artificial

## Herramienta utilizada
Claude (Anthropic) — a través de claude.ai

## Metodología de trabajo
Utilicé Claude como herramienta de consulta y apoyo durante el desarrollo. Mi forma de trabajar fue: yo planteaba lo que necesitaba hacer, Claude me explicaba los conceptos involucrados y las opciones disponibles, y yo tomaba las decisiones de implementación y escribía el código en mi editor. Cuando aparecían errores, los analizábamos juntos y yo aplicaba las correcciones. Las decisiones de arquitectura (tema del proyecto, estructura de pestañas, qué componentes usar, qué datos mostrar) fueron mías.
## Registro de uso por sesión

### Sesión 1 — 29/11/2026 (domingo)
**Qué hice con ayuda de IA:**
- Claude me explicó qué es el archivo IA.md y por qué se necesita.
- Me guió para verificar mi entorno de desarrollo (Node, npm, Ionic CLI, Git, Angular CLI).
- Me guió para crear el proyecto Ionic con la plantilla tabs y la opción Standalone.
- Me guió para crear el repositorio en GitHub, configurar SSH y subir el código.
- Me guió para renombrar las pestañas (Empleados, Departamentos, Favoritos) y asignar íconos.
- Me guió para configurar los archivos de environments con la URL de la API.
- Me guió para crear la interfaz TypeScript (User, UserCompany, UserResponse).
- Me guió para crear el servicio EmpleadoService con HttpClient.
- Me guió para consumir el servicio en Tab 1 y mostrar la lista de empleados con ion-list e ion-avatar.
- Me guió para agregar ion-spinner como indicador de carga y manejo de errores.
- Me guió para agregar ion-searchbar con búsqueda vía API.
- Me guió para agregar ion-refresher (pull-to-refresh).

**Código generado por IA:** Claude me mostró fragmentos de código como parte de la enseñanza. Yo los escribí manualmente en VS Code siguiendo sus indicaciones. Los archivos donde aplica: empleado.service.ts, user.interface.ts, tab1.page.ts, tab1.page.html, tabs.page.html, tabs.page.ts, main.ts (provideHttpClient), environment.ts y environment.prod.ts.

**Qué modifiqué o corregí:** Tuve que recrear empleado.service.ts porque tenía un carácter invisible que impedía la compilación. Agregué ChangeDetectorRef porque el proyecto no usa zone.js y la vista no se actualizaba después de recibir los datos de la API. Quité [fullScreen] del ion-content porque daba error de compilación. Agregué tipado explícito a los parámetros del subscribe (UserResponse, any) porque TypeScript estricto lo exigía.

### Sesión 2 — 30/11/2026 (lunes)
**Qué hice con ayuda de IA:**
- Claude me guió para crear la pestaña Departamentos (Tab 2): listar departamentos extraídos de la API y filtrar empleados al tocar uno.
- Me guió para agregar la lógica de favoritos al servicio (toggleFavorito, esFavorito, getFavoritos).
- Me guió para agregar ion-item-sliding en Tab 1 para marcar favoritos deslizando.
- Me guió para crear la pestaña Favoritos (Tab 3) mostrando los empleados marcados.
- Me guió para crear el componente empleado-detalle y el ion-modal para ver el detalle completo de un empleado.

**Código generado por IA:** Claude me proporcionó los fragmentos de código para tab2.page.ts, tab2.page.html, tab3.page.ts, tab3.page.html, y el componente empleado-detalle.component.ts. Yo los escribí en VS Code.

**Qué modifiqué o corregí:** Agregué ionViewWillEnter con ChangeDetectorRef en Tab 3 porque los favoritos no se actualizaban al cambiar de pestaña. Cambié el tipo de retorno de verDetalle de void a Promise<void> porque era una función async.

### Sesión 3 — 01/12/2026 (martes)
**Qué hice con ayuda de IA:**
- Claude me guió para verificar que npm run build compile sin errores.
- Me guió para escribir el README.md y el IA.md.

**Código generado por IA:** Ninguno. Solo documentación.

## Resumen general
Claude fue utilizado como herramienta de aprendizaje y guía durante todo el desarrollo. No se copió código directamente sin entenderlo. Cada fragmento fue explicado antes de implementarlo, y los errores fueron diagnosticados y corregidos de forma conjunta.