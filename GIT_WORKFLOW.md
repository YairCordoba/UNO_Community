# Flujo de Trabajo con Git: UNO Community

Para mantener un repositorio limpio y organizado, seguiremos el modelo **GitFlow**. Aquí tienes los comandos y reglas principales.

## 1. Ramas Principales
- `main`: Código en producción. Nunca se toca directamente.
- `develop`: Código en desarrollo. Es la rama base para nuevas funcionalidades.

## 2. Creación de una funcionalidad (Feature)
Cuando vayas a trabajar en algo nuevo (ej: el login):

1. Asegúrate de estar en `develop` y actualizado:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Crea una rama para tu tarea:
   ```bash
   git checkout -b feature/user-login
   ```
3. Trabaja, añade archivos y haz commits:
   ```bash
   git add .
   git commit -m "feat: implementar formulario de login"
   ```
4. Sube tu rama al servidor:
   ```bash
   git push origin feature/user-login
   ```
5. Abre un **Pull Request** en GitHub de `feature/user-login` hacia `develop`.

## 3. Reglas de Commits
Usaremos **Conventional Commits**:
- `feat:` para nuevas funcionalidades.
- `fix:` para corrección de errores.
- `docs:` para cambios en documentación.
- `test:` para añadir o modificar pruebas.
- `chore:` para tareas de mantenimiento (deps, configs).

Ejemplo: `feat: agregar sistema de votación de reglas`

## 4. Proceso de Entrega (Sprint)
Al final de cada Sprint (7 semanas en total):
1. Se crea una rama `release/v1.0` desde `develop`.
2. Se corrigen detalles finales.
3. Se mezcla en `main` y en `develop`.
4. Se pone un tag: `git tag -a v1.0 -m "Versión 1.0"`.
