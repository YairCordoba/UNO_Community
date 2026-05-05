@echo off
echo === INICIANDO TODO EL SISTEMA UNO COMMUNITY ===

echo Lanzando Backend JavaScript en puerto 5000...
start cmd /k "cd server && npm.cmd start"

echo Lanzando Backend Python en puerto 8000...
start cmd /k "cd python_backend && python app.py"

echo Lanzando Frontend en puerto 3000...
start cmd /k "cd client && npm.cmd start"

echo === TODO ESTA EN MARCHA ===
echo Abre http://localhost:3000 en tu navegador.
pause
