@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Starting Hugo server at http://localhost:1313 ...
".tools\hugo\hugo.exe" server -D --bind 127.0.0.1 --port 1313
pause