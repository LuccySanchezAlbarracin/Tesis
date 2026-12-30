# Técnicas de Verificación Formal de Software como Fundamento Teórico para el Proyecto de Investigación FCI-027 de la Universidad de Guayaquil

Repositorio de soporte para una revisión sistemática de literatura (protocolo de Kitchenham) sobre técnicas de verificación formal de software, las herramientas que las implementan, las propiedades que verifican y sus barreras de adopción. Contiene el corpus de artículos filtrados y dos algoritmos: uno que elimina artículos duplicados entre bases de datos y otro que clasifica cada artículo según las preguntas de investigación. Los resultados sirven como fundamento teórico del proyecto FCI-027 *"Un DSL Declarativo para la Verificación Formal y el Testing Basado en Modelos de Software mediante Narrowing en Maude"*.

## Contenido del repositorio

| Carpeta        | Descripción                                                              |
|----------------|--------------------------------------------------------------------------|
| `algoritmos/`  | Scripts de deduplicación y de clasificación según las preguntas de investigación |
| `documentos/`  | Artículos científicos ya filtrados, listos para el análisis              |

## Documentos

Las cadenas de búsqueda se estructuraron mediante un visor interactivo que permite consultar individualmente las estrategias aplicadas en las tres bases de datos científicas utilizadas en la revisión sistemática de literatura.

### Visor de cadenas de búsqueda

<div align="center">
<a href="https://luccysanchezalbarracin.github.io/Tesis/" target="_blank" rel="noopener noreferrer">
  [![Consultar cadenas de búsqueda](https://img.shields.io/badge/Consultar-Cadenas_de_búsqueda-2457C5?style=for-the-badge)]
</a>

**Scopus | IEEE Xplore | ACM Digital Library**

</div>

El visor permite:
- Navegar entre las cadenas de búsqueda mediante paginación.
- Consultar individualmente la estrategia aplicada en cada base de datos.
- Copiar las cadenas para su reutilización.

### Filtrado aplicado

- Publicaciones entre 2010 y 2025.
- Artículos de revistas y revisados por pares.
- Relación directa con técnicas de verificación formal, herramientas de verificación o barreras de adopción.
- Se excluyeron trabajos centrados exclusivamente en generación de casos de prueba, publicaciones no revisadas por pares, duplicados y versiones preliminares cuando existe una versión final.

**Formato:** ----

**Cantidad:** ---

### Filtrado aplicado

- Publicaciones entre 2010 y 2025.
- Artículos de revistas y revisados por pares.
- Relación directa con técnicas de verificación formal, herramientas de verificación o barreras de adopción.
- Se excluyeron trabajos centrados exclusivamente en generación de casos de prueba, publicaciones no revisadas por pares, duplicados y versiones preliminares cuando existe una versión final.

**Formato:** ----

**Cantidad:** ---

### Filtrado aplicado

- Publicaciones entre 2010 y 2025.
- Artículos de revistas y revisados por pares.
- Relación directa con técnicas de verificación formal, herramientas de verificación o barreras de adopción.
- Se excluyeron trabajos centrados exclusivamente en generación de casos de prueba, publicaciones no revisadas por pares, duplicados y versiones preliminares cuando existe una versión final.

**Formato:** ----

**Cantidad:** ---
- **Filtrado aplicado:**
  - Publicaciones entre 2010 y 2025.
  - Artículos de revistas y revisadas por pares.
  - Relación directa con técnicas de verificación formal, herramientas de verificación o barreras de adopción.
  - Se excluyeron trabajos centrados exclusivamente en generación de casos de prueba, publicaciones no revisadas por pares, duplicados y versiones preliminares cuando existe una versión final.
- **Formato:** ----
- **Cantidad:** ---

## Algoritmos

| Archivo                                 | Qué hace                                                                 |
|-----------------------------------------|--------------------------------------------------------------------------|
| `algoritmos/deduplicacion.py`           | Detecta y elimina artículos repetidos entre las distintas bases de datos para evitar contar un mismo estudio dos o más veces |
| `algoritmos/preguntas_investigacion.py` | Evalúa cada artículo frente a la pregunta de cribado y las preguntas de investigación RQ1, RQ2 y RQ3 |

### Preguntas que aplica el algoritmo de clasificación
- **RQ1:** ¿Qué técnicas de verificación formal se aplican en un sistema software, cuáles propiedades verifican y cuáles son sus diferencias entre sí?
- **RQ2:** ¿Qué herramientas existen en la literatura y cuáles son las técnicas de verificación formal que implementan?
- **RQ3:** ¿Qué barreras de adopción se describen en la literatura para estas herramientas y qué rol desempeña el lenguaje de especificación en dichas barreras?

## Uso

1. Eliminar duplicados del corpus:

       python algoritmos/deduplicacion.py documentos/[archivo_entrada]

2. Clasificar los artículos según las preguntas de investigación:

       python algoritmos/preguntas_investigacion.py documentos/[archivo_sin_duplicados]

## Resultados

- Corpus final de artículos únicos (sin duplicados).
- Clasificación de cada artículo según la pregunta de cribado y RQ1–RQ3.

## Autores

- Sebastián Emilio Ramírez Avilés
- Luccy Verónica Sánchez Albarracín

**Docente tutor:** Ing. Ángel Eduardo Cuenca Ortega
**Institución:** Universidad de Guayaquil – Facultad de Ciencias Matemáticas y Físicas – Carrera de Software
**Periodo:** 2025–2026, Ciclo II

## Licencia

Uso exclusivamente académico, en el marco del Trabajo de Integración Curricular y del proyecto de investigación FCI-027 de la Universidad de Guayaquil.
