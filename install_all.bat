@echo off
echo === INSTALANDO DEPENDENCIAS DE UNO COMMUNITY ===

echo [1/3] Instalando Backend JavaScript...
cd server && call npm.cmd install && cd ..

echo [2/3] Instalando Frontend (Vanilla JS)...
cd client && call npm.cmd install && cd ..

echo [3/3] Instalando Backend Python...
cd python_backend && pip install -r requirements.txt && cd ..

echo === INSTALACION COMPLETADA ===
pause
