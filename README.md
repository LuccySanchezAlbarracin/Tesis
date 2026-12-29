# Técnicas de Verificación Formal de Software como Fundamento Teórico para el Proyecto de Investigación FCI-027 de la Universidad de Guayaquil

Repositorio de soporte para una revisión sistemática de literatura (protocolo de Kitchenham) sobre técnicas de verificación formal de software, las herramientas que las implementan, las propiedades que verifican y sus barreras de adopción. Contiene el corpus de artículos filtrados y dos algoritmos: uno que elimina artículos duplicados entre bases de datos y otro que clasifica cada artículo según las preguntas de investigación. Los resultados sirven como fundamento teórico del proyecto FCI-027 *"Un DSL Declarativo para la Verificación Formal y el Testing Basado en Modelos de Software mediante Narrowing en Maude"*.

## Contenido del repositorio

| Carpeta        | Descripción                                                              |
|----------------|--------------------------------------------------------------------------|
| `algoritmos/`  | Scripts de deduplicación y de clasificación según las preguntas de investigación |
| `documentos/`  | Artículos científicos ya filtrados, listos para el análisis              |

## Documentos

- **Origen:** búsquedas en Scopus, IEEE Xplore y ACM Digital Library.
### Navegación de cadenas de búsqueda
| Página | Base de datos |
|:---:|---|
| [01](#01-scopus) | Scopus |
| [02](#02-ieee-xplore) | IEEE Xplore |
| [03](#03-acm-digital-library) | ACM Digital Library |

---

### 01. Scopus

**Cadena de búsqueda:**

```sql
TITLE (
  "formal verification" OR "formal method" OR "formal methods" OR
  "software verification" OR "program verification" OR
  "program correctness" OR "formal proof" OR "verified software"
)
AND TITLE-ABS-KEY (
  "model checking" OR "bounded model checking" OR
  "theorem proving" OR "automated theorem proving" OR "interactive theorem proving" OR
  "abstract interpretation" OR
  "deductive verification" OR
  "symbolic execution" OR
  "runtime verification" OR "runtime monitoring" OR
  "SMT solver" OR "SAT solver" OR "SAT-based" OR "SMT-based" OR
  "Hoare logic" OR "Hoare triple" OR
  "temporal logic" OR "LTL" OR "CTL" OR
  "refinement calculus" OR
  "separation logic" OR
  "property-based verification" OR "invariant checking" OR
  "contract-based verification" OR "assume-guarantee"
)
AND NOT TITLE-ABS-KEY (
  "hardware verification" OR "circuit verification" OR
  "VLSI" OR "FPGA" OR "RTL verification" OR
  "machine learning" OR "deep learning" OR "neural network" OR
  "reinforcement learning" OR
  "biological system" OR "systems biology" OR "biochemical" OR
  "medical image" OR "clinical" OR
  "cryptographic protocol" OR "network protocol" OR
  "quantum circuit" OR "quantum computing" OR
  "database verification" OR
  "robot" OR "autonomous vehicle" OR
  "transactional memory" OR "concurrency control" OR
  "database transaction" OR "distributed system" OR
  "operating system" OR "file system" OR
  "compiler optimization" OR "garbage collection" OR
  "memory management" OR "cache" OR
  "network security" OR "intrusion detection" OR
  "performance evaluation" OR "benchmarking"
)
AND PUBYEAR > 2009
AND PUBYEAR < 2026
AND ( LIMIT-TO ( SUBJAREA, "COMP" ) )
AND ( LIMIT-TO ( DOCTYPE,"ar" ))
AND ( LIMIT-TO ( LANGUAGE, "English" ) )
```

[⬆ Volver a navegación](#navegación-de-cadenas-de-búsqueda)

---

### 02. IEEE Xplore

**Cadena de búsqueda:**

```text
(("Document Title":"formal verification" OR "Document Title":"formal method" OR "Document Title":"formal methods" OR "Document Title":"software verification" OR "Document Title":"program verification" OR "Document Title":"program correctness" OR "Document Title":"formal proof" OR "Document Title":"verified software"
) 
AND (
"Abstract":"model checking" OR "Abstract":"bounded model checking" OR "Abstract":"theorem proving" OR "Abstract":"automated theorem proving" OR "Abstract":"interactive theorem proving" OR 
"Abstract":"abstract interpretation" OR "Abstract":"deductive verification" OR "Abstract":"symbolic execution" OR "Abstract":"runtime verification" OR "Abstract":"runtime monitoring" OR 
"Abstract":"SMT solver" OR "Abstract":"SAT solver" OR "Abstract":"SAT-based" OR "Abstract":"SMT-based" OR "Abstract":"Hoare logic" OR "Abstract":"Hoare triple" OR "Abstract":"temporal logic" OR "Abstract":"LTL" OR "Abstract":"CTL" OR "Abstract":"refinement calculus" OR 
"Abstract":"separation logic" OR "Abstract":"property-based verification" OR "Abstract":"invariant checking" OR "Abstract":"contract-based verification" OR "Abstract":"assume-guarantee" OR "Index Terms":"model checking" OR "Index Terms":"bounded model checking" OR "Index Terms":"theorem proving" OR "Index Terms":"automated theorem proving" OR "Index Terms":"interactive theorem proving" OR "Index Terms":"abstract interpretation" OR "Index Terms":"deductive verification" OR "Index Terms":"symbolic execution" OR "Index Terms":"runtime verification" OR "Index Terms":"runtime monitoring" OR "Index Terms":"SMT solver" OR "Index Terms":"SAT solver" OR "Index Terms":"SAT-based" OR "Index Terms":"SMT-based" OR "Index Terms":"Hoare logic" OR "Index Terms":"Hoare triple" OR "Index Terms":"temporal logic" OR "Index Terms":"LTL" OR "Index Terms":"CTL" OR "Index Terms":"refinement calculus" OR "Index Terms":"separation logic" OR "Index Terms":"property-based verification" OR "Index Terms":"invariant checking" OR "Index Terms":"contract-based verification" OR "Index Terms":"assume-guarantee"
)
 AND NOT ("Abstract":"hardware verification" OR "Abstract":"circuit verification" OR "Abstract":"VLSI" OR "Abstract":"FPGA" OR "Abstract":"RTL verification" OR "Abstract":"machine learning" OR "Abstract":"deep learning" OR "Abstract":"neural network" OR "Abstract":"reinforcement learning" OR "Abstract":"biological system" OR "Abstract":"systems biology" OR "Abstract":"biochemical" OR "Abstract":"medical image" OR "Abstract":"clinical" OR "Abstract":"cryptographic protocol" OR "Abstract":"network protocol" OR "Abstract":"quantum circuit" OR "Abstract":"quantum computing" OR "Abstract":"database verification" OR "Abstract":"robot" OR "Abstract":"autonomous vehicle" OR "Abstract":"transactional memory" OR "Abstract":"concurrency control" OR "Abstract":"database transaction" OR "Abstract":"distributed system" OR "Abstract":"operating system" OR "Abstract":"file system" OR "Abstract":"compiler optimization" OR "Abstract":"garbage collection" OR "Abstract":"memory management" OR "Abstract":"cache" OR "Abstract":"network security" OR "Abstract":"intrusion detection" OR "Abstract":"performance evaluation" OR "Abstract":"benchmarking" 
OR "Index Terms":"hardware verification" OR "Index Terms":"circuit verification" OR "Index Terms":"VLSI" OR "Index Terms":"FPGA" OR "Index Terms":"RTL verification" OR "Index Terms":"machine learning" OR "Index Terms":"deep learning" OR "Index Terms":"neural network" OR "Index Terms":"reinforcement learning" OR "Index Terms":"biological system" OR "Index Terms":"systems biology" OR "Index Terms":"biochemical" OR "Index Terms":"medical image" OR "Index Terms":"clinical" OR "Index Terms":"cryptographic protocol" OR "Index Terms":"network protocol" OR "Index Terms":"quantum circuit" OR "Index Terms":"quantum computing" OR "Index Terms":"database verification" OR "Index Terms":"robot" OR "Index Terms":"autonomous vehicle" OR "Index Terms":"transactional memory" OR "Index Terms":"concurrency control" OR "Index Terms":"database transaction" OR "Index Terms":"distributed system" OR "Index Terms":"operating system" OR "Index Terms":"file system" OR "Index Terms":"compiler optimization" OR "Index Terms":"garbage collection" OR "Index Terms":"memory management" OR "Index Terms":"cache" OR "Index Terms":"network security" OR "Index Terms":"intrusion detection" OR "Index Terms":"performance evaluation" OR "Index Terms":"benchmarking"))
```

[⬆ Volver a navegación](#navegación-de-cadenas-de-búsqueda)

---

### 03. ACM Digital Library

**Cadena de búsqueda:**

```text
( Title:("formal verification") OR Title:("formal method") OR Title:("formal methods") OR
    Title:("software verification") OR Title:("program verification") OR
    Title:("program correctness") OR Title:("formal proof") OR Title:("verified software") )

  AND

  ( Abstract:("model checking") OR Abstract:("bounded model checking") OR
    Abstract:("theorem proving") OR Abstract:("automated theorem proving") OR Abstract:("interactive theorem proving") OR
    Abstract:("abstract interpretation") OR
    Abstract:("deductive verification") OR
    Abstract:("symbolic execution") OR
    Abstract:("runtime verification") OR Abstract:("runtime monitoring") OR
    Abstract:("SMT solver") OR Abstract:("SAT solver") OR Abstract:("SAT-based") OR Abstract:("SMT-based") OR
    Abstract:("Hoare logic") OR Abstract:("Hoare triple") OR
    Abstract:("temporal logic") OR Abstract:("LTL") OR Abstract:("CTL") OR
    Abstract:("refinement calculus") OR
    Abstract:("separation logic") OR
    Abstract:("property-based verification") OR Abstract:("invariant checking") OR
    Abstract:("contract-based verification") OR Abstract:("assume-guarantee") )

  AND NOT

  ( Abstract:("hardware verification") OR Abstract:("circuit verification") OR
    Abstract:("VLSI") OR Abstract:("FPGA") OR Abstract:("RTL verification") OR
    Abstract:("machine learning") OR Abstract:("deep learning") OR Abstract:("neural network") OR
    Abstract:("reinforcement learning") OR
    Abstract:("biological system") OR Abstract:("systems biology") OR Abstract:("biochemical") OR
    Abstract:("medical image") OR Abstract:("clinical") OR
    Abstract:("cryptographic protocol") OR Abstract:("network protocol") OR
    Abstract:("quantum circuit") OR Abstract:("quantum computing") OR
    Abstract:("database verification") OR
    Abstract:("robot") OR Abstract:("autonomous vehicle") OR
    Abstract:("transactional memory") OR Abstract:("concurrency control") OR
    Abstract:("database transaction") OR Abstract:("distributed system") OR
    Abstract:("operating system") OR Abstract:("file system") OR
    Abstract:("compiler optimization") OR Abstract:("garbage collection") OR
    Abstract:("memory management") OR Abstract:("cache") OR
    Abstract:("network security") OR Abstract:("intrusion detection") OR
    Abstract:("performance evaluation") OR Abstract:("benchmarking") )
```

[⬆ Volver a navegación](#navegación-de-cadenas-de-búsqueda)

---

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
