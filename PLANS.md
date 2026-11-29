# Plan: One Dark Vivid Nights 0.2.0 para VS Code

La versión `0.2.0` combina la cobertura ampliada de VS Code con superficies Zinc propias y un
lienzo negro puro. La extensión entrega un solo tema, **One Dark Vivid Nights**, con el nombre
y la ruta originales.

## Alcance y punto de partida

- Solo cambia la oferta de temas de VS Code. Zed y OpenCode conservan sus artefactos y apariencia.
- Se conserva la identidad de la extensión, la etiqueta y la ruta del tema actual. No se añaden
  ajustes, comandos, código de activación ni otra extensión.
- Base de comparación: [VS Code 1.147.0](https://github.com/microsoft/vscode/tree/1.147.0) y su
  [referencia de colores fijada](https://github.com/microsoft/vscode-docs/blob/5077ff7a43118d4f7b595f4cee0ac4ee08dd570d/api/references/theme-color.md);
  [One Dark Pro Night Flat 3.20.7](https://github.com/Binaryify/OneDark-Pro/blob/19db06b98d3a4e553ac87f421a7125718a6ce7bb/themes/OneDark-Pro-night-flat.json)
  sirve para detectar diferencias, no para reemplazar nuestra paleta ni nuestras reglas.
- La auditoría encontró **288 de 971 claves documentadas** emitidas por el tema. Quedan **683**
  por revisar, incluidas las **29 de Modern UI** y **102** que Night Flat ya define (86 incorporadas
  por Night Flat desde 3.19.0 y 16 anteriores). Esos conjuntos se solapan; no se suman.
- Los 10 selectores semánticos de Night Flat ya están presentes. Faltan 7 selectores TextMate
  nuevos: 5 para mensajes de commit y 2 para operadores escritos como palabras en C++.
  Los ajustes, comandos y variantes de One Dark Pro no cambiaron entre 3.19.0 y 3.20.7.

## Cobertura y compatibilidad

### 1. Fijar el inventario y las reglas de cobertura

- [x] Actualizar `packages/vscode/src/color-id-registry.ts` y guardar un inventario reproducible
      con las referencias fijadas. Contrastar la documentación con el registro/esquema de la versión
      estable para detectar IDs públicos válidos que no aparezcan en la lista documental. No depender
      de la red durante la generación ni las pruebas.
- [x] Para cada clave del inventario, registrar su rol y si ya existe, se debe añadir o tiene
      una excepción justificada. **Definir explícitamente todos los IDs públicos aplicables a un
      tema oscuro**; no dejar claves sin revisar ni dar por cubierto un color solo porque VS Code
      aplica un valor por defecto. Documentar por clave las excepciones, por ejemplo colores
      exclusivos de alto contraste o una clave obsoleta con reemplazo. Quedan fuera los IDs privados
      y los registrados dinámicamente por extensiones de terceros; Git, Chat y Agents integrados
      sí se revisan.
- [ ] Distinguir «documentado en la versión actual» de «disponible desde la versión mínima».
      Mantener `engines.vscode` en `^1.85.0` si una prueba en esa versión confirma que el tema carga y
      que los IDs posteriores no afectan al diseño clásico. No elevar la versión mínima sin una
      decisión explícita.

### 2. Completar colores y sintaxis

- [x] Ampliar los mapas de `packages/vscode/src/workbench.ts` por familia. Empezar por los **29
      colores de Modern UI** —marco, superficies, pestañas, barra de actividad y controles de
      redimensionado— y por las diferencias con Night Flat: editor vacío, Sticky Scroll, selección y
      edición vinculada, minimapa, chat en línea, Agents, Git/gráfico y diffs múltiples. Completar
      después todas las demás familias del inventario, incluidos sus estados de foco, activo,
      selección, inactivo y hover donde existan.
- [x] Resolver los colores a roles de superficie, texto, borde, interacción y estado del
      proyecto. No importar los colores ni la decisión de quitar bordes de Night Flat. Documentar
      las omisiones elegidas y revisar las capas que requieren alfa para no ocultar texto ni otras
      decoraciones.
- [x] Añadir los selectores de Git confirmados en la gramática integrada: asunto demasiado
      largo en rojo, y estilos de diff para archivos modificados/renombrados, nuevos y eliminados.
      Añadir las dos variantes del selector de operadores de C++ y verificar también los operadores
      simbólicos como control. Mantener el orden y los estilos de las demás reglas TextMate y las
      10 asignaciones semánticas actuales.

### 3. Verificar la cobertura ampliada

- [x] Añadir pruebas que fallen si falta un ID aplicable, se emite un ID no reconocido, hay una
      excepción sin motivo o falta un caso nuevo de Git/C++. No limitarse a validar las claves
      emitidas: comprobar la cobertura contra el inventario fijado.
- [x] Regenerar la única contribución de VS Code y ejecutar `pnpm validate`,
      `pnpm check-generated` y `pnpm verify:vsix`. Comprobar que Zed y OpenCode no cambian byte por
      byte.
- [ ] Instalar el VSIX en un perfil de prueba de VS Code 1.147, con Modern UI activada y
      desactivada. Verificar grupos vacíos, pestañas, foco, selección, Git/diffs, Sticky Scroll,
      terminal, Chat y Agents. Revisar los fixtures nuevos con **Developer: Inspect Editor Tokens
      and Scopes** y comparar los existentes con el tema anterior. Hacer una prueba de carga y
      apariencia clásica en VS Code 1.85.

**Criterio de salida:** el inventario no tiene claves sin clasificar; todas las aplicables están
definidas y verificadas; el VSIX aún contiene un solo tema. Si un caso visual no puede probarse,
dejarlo identificado como pendiente, no como aprobado.

**Estado de cobertura:** 977 colores explícitos y 43 excepciones sobre 1.020 IDs revisados.
Las tres claves preexistentes de burbuja y borde de código de Chat mantienen su tono y
ahora tienen alfa, porque el registro de VS Code exige transparencia. El usuario reportó
una experiencia visual satisfactoria en VS Code. No se confirmó la versión utilizada ni
la prueba específica en VS Code 1.85 o 1.147; esas comprobaciones siguen pendientes.

## Superficies Zinc y empaquetado unificado

### 4. Aplicar los roles Zinc al tema de VS Code

- [x] Mantener un único conjunto de mapas de workbench, TextMate y tokens semánticos. Resolver
      las superficies Zinc con roles del núcleo y conservar los roles compartidos de sintaxis,
      diagnósticos, Git y ANSI. No introducir una segunda definición de tema ni cambiar la
      apariencia que consumen Zed y OpenCode.
- [x] Mantener la base de Vivid Nights inspirada en One Dark Pro. Los cambios de color se
      limitan a la interfaz de VS Code: la sintaxis, los comentarios, los acentos, Git y los
      colores ANSI conservan los valores originales de Vivid Nights.
- [x] Adaptar la jerarquía de [shadcn/ui](https://ui.shadcn.com/docs/theming) y acercarla al
      negro puro usando [Tailwind Zinc](https://tailwindcss.com/docs/colors) como inspiración,
      no como paleta literal. `#000000` para editor y terminal, `#09090b` para el marco moderno,
      `#0c0c0e` para lateral y barras, `#101013` para línea/pestaña activa, `#151518` para
      superficies elevadas, `#19191e` para Quick Input, `#1f1f23` para confirmaciones internas,
      `#1c1c20` para entradas y hover de listas, `#202024` para selección inactiva y `#242429`
      para selección activa. Mantener texto `#e5e5e5`,
      destacado `#fafafa` y secundario `#a1a1a1`. Comprobar 4,5:1 en pares clave de texto y
      3:1 en bordes funcionales y foco representativos.
- [ ] Revisar visualmente selección, búsqueda, diffs, diagnósticos y terminal. Las pruebas miden
      el texto principal sobre las capas semitransparentes ya compuestas y los roles principales
      de sintaxis sobre selección activa, inactiva y coincidencias. Los comentarios Vivid pueden
      bajar de 4,5:1 en búsqueda y diff, y ANSI negro/negro brillante contrastan poco contra negro
      puro. Esas excepciones siguen pendientes de decisión para no alterar sintaxis y ANSI.

### 5. Empaquetar y verificar un solo tema

- [x] Dejar `One Dark Vivid Nights` como única contribución `vs-dark`, con el artefacto
      `themes/one-dark-vivid-nights-color-theme.json`. Las pruebas de generación, manifiesto y
      VSIX rechazan archivos inesperados.
- [x] Confirmar que el artefacto unificado conserva los colores y el comportamiento aprobados.
      Zed y OpenCode se regeneran byte por byte sin cambios.
- [ ] Completar la revisión visual del VSIX unificado en clásico y Modern UI según
      [docs/verification.md](docs/verification.md), sin publicar nada.

**Criterio de salida:** el VSIX `0.2.0` contiene un solo tema con las superficies Zinc y la
cobertura ampliada de VS Code. Zed y OpenCode conservan sus artefactos y su apariencia.
