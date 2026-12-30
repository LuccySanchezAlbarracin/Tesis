# Cadenas de búsqueda

**01 · Scopus** | [<kbd> 02 · IEEE Xplore </kbd>](ieee.md) [<kbd> 03 · ACM Digital Library </kbd>](acm.md)

## Scopus

Consulta utilizada en la base de datos Scopus.

```text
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

Página 1 de 3 | [<kbd> Siguiente → </kbd>](ieee.md)

[Volver al README](../README.md#cadenas-de-búsqueda)