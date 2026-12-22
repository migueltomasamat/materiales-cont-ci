# Diseño de pipelines CI idempotentes y seguros con GitHub Actions

## Buenas prácticas en workflows CI

```yaml
permissions:
  contents: read
  packages: write
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
```

- **Mínimo privilegio en `GITHUB_TOKEN`:** declara siempre `permissions:` explícito.
- **Idempotencia:** ejecutar dos veces el mismo job con el mismo commit produce idéntico artefacto y resultado sin duplicar recursos.
- **Trazabilidad:** vincula cada Pull Request a su incidencia (`Fixes #18`) y publica artefactos firmados con el hash del commit.

[&larr; Volver a Manuales prácticos](index.md)
