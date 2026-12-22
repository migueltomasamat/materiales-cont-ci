# Mantenimiento curso a curso — Definición de flujos de procesos en integración continua (`5167`)

- **Runners y acciones CI:** revisar anualmente versiones fijadas de acciones (`actions/checkout`, `docker/build-push-action`, `trivy-action`) usando preferiblemente *commit SHAs* para seguridad de cadena de suministro.

- Verificar siempre la compilación limpia con `uvx zensical build --clean` y actualizar `VERSION`, `CHANGELOG.md`, `docs/versiones.md`, `docs/index.md` y `zensical.toml` al publicar nueva versión SemVer.
