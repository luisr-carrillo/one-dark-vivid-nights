# Plan: cobertura completa de VS Code y variante OLED

**Orden obligatorio:** primero completar y verificar **One Dark Vivid Nights** en VS Code. Solo
después generar **One Dark Vivid Nights OLED** sobre esa misma cobertura. Son dos entregas
independientes: la primera debe poder usarse sin la segunda.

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

## Fase 1 — Completar el tema actual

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

### 2. Completar colores y sintaxis sin rediseñar el tema base

- [x] Ampliar los mapas de `packages/vscode/src/workbench.ts` por familia. Empezar por los **29
      colores de Modern UI** —marco, superficies, pestañas, barra de actividad y controles de
      redimensionado— y por las diferencias con Night Flat: editor vacío, Sticky Scroll, selección y
      edición vinculada, minimapa, chat en línea, Agents, Git/gráfico y diffs múltiples. Completar
      después todas las demás familias del inventario, incluidos sus estados de foco, activo,
      selección, inactivo y hover donde existan.
- [x] Resolver los colores a roles de superficie, texto, borde, interacción y estado del
      proyecto. Conservar los valores y estilos existentes; cualquier reemplazo necesario por una
      deprecación debe quedar identificado. No importar los colores ni la decisión de quitar bordes
      de Night Flat. Revisar las capas que requieren alfa para no ocultar texto ni otras
      decoraciones.
- [x] Añadir los selectores de Git confirmados en la gramática integrada: asunto demasiado
      largo en rojo, y estilos de diff para archivos modificados/renombrados, nuevos y eliminados.
      Añadir las dos variantes del selector de operadores de C++ y verificar también los operadores
      simbólicos como control. Mantener el orden y los estilos de las demás reglas TextMate y las
      10 asignaciones semánticas actuales.

### 3. Cerrar la fase antes de empezar OLED

- [x] Añadir pruebas que fallen si falta un ID aplicable, se emite un ID no reconocido, hay una
      excepción sin motivo o falta un caso nuevo de Git/C++. No limitarse a validar las claves
      emitidas: comprobar la cobertura contra el inventario fijado.
- [x] Regenerar solo el tema base como contribución de VS Code y ejecutar `pnpm validate`,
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

**Estado de cobertura:** 984 colores explícitos y 36 excepciones sobre 1.020 IDs revisados.
Las tres claves preexistentes de burbuja y borde de código de Chat mantienen su tono y
ahora tienen alfa, porque el registro de VS Code exige transparencia. Queda pendiente
la revisión visual y de compatibilidad en las dos versiones indicadas.

## Fase 2 — Generar One Dark Vivid Nights OLED

### 4. Añadir una paleta, no un segundo juego de reglas

- [ ] Mantener un único conjunto de mapas de workbench, TextMate y tokens semánticos. Hacer
      que `packages/vscode/src/theme-document.ts` los resuelva con la paleta correspondiente, por
      rol, no por reemplazo de hexadecimales en el JSON. Así, dos roles que hoy coincidan en color
      pueden seguir separados. Definir los nuevos valores en una paleta nominada con una única
      fuente de verdad; no cambiar la paleta que consumen Zed y OpenCode.
- [ ] Tomar los tonos de
      [OLED Pair / OLED Dark](https://github.com/aamonnaig4/orca-plugins/tree/23e34c5c35a4d8f56460a1d6adae8f83e245a93d/plugins/oled-pair)
      sin importar sus asignaciones. Punto de partida: variables y propiedades `#ff6b6b`, tipos
      `#ffd479`, funciones `#7cc4ff`, operadores `#6fe0d0`, números `#ffb070`, cadenas `#9ee39e`,
      palabras clave `#c7a8ff` y comentarios `#8c8c8c`.
- [ ] Partir de `#000000` para el editor y el terminal; `#080a0d` para barras y lateral;
      `#0f0f0f` para línea/pestaña activa; `#141414` para superficies elevadas, y `#1c2128` para la
      selección en listas. Asignar también los fondos de Modern UI. Revisar que las capas se
      distingan por bordes o indicadores donde la diferencia de fondo sea pequeña.
- [ ] Verificar el contraste de comentarios, selección de texto, búsqueda, diffs, diagnósticos y
      terminal sobre los fondos finales. Revisar las capas semitransparentes ya compuestas. No
      copiar sin ajuste el negro ANSI de OLED Pair (`#1c1c1c` sobre `#000000`, contraste 1,23:1)
      ni igualar estados que deban distinguirse. Registrar qué colores proceden de OLED Dark y
      cuáles se ajustaron, con atribución MIT a Lovecast Inc. en el repositorio y el VSIX.

### 5. Empaquetar y verificar ambos temas

- [ ] Añadir `One Dark Vivid Nights OLED` como segunda contribución `vs-dark` en
      `packages/vscode/package.json`, con el artefacto `themes/one-dark-vivid-nights-oled-color-theme.json`.
      Actualizar la generación, el chequeo de artefactos y las pruebas de manifiesto y VSIX;
      exigir exactamente los dos temas previstos y ningún archivo inesperado.
- [ ] Probar que ambos documentos tienen exactamente las mismas claves de interfaz y selectores
      semánticos, y las mismas reglas TextMate en el mismo orden y con los mismos estilos. Solo
      deben diferir sus nombres y valores de color. Probar que el artefacto del tema base sigue
      idéntico al de la fase 1 y que la regeneración es determinista.
- [ ] Repetir `pnpm validate`, `pnpm check-generated` y `pnpm verify:vsix`. Instalar un solo VSIX,
      alternar ambos temas y revisar los mismos casos de la fase 1, más selección activa/inactiva,
      contrastes sobre negro puro y ANSI normal/brillante. Actualizar el README y la guía de
      verificación con la selección y la vuelta al tema base, sin publicar nada.

**Criterio de salida:** se puede alternar entre el tema actual y OLED sin reinstalar la
extensión ni cambiar las reglas de resaltado. Ambos conservan la cobertura aprobada en la fase 1,
y Zed y OpenCode siguen sin cambios.
