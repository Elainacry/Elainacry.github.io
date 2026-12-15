@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Building site...
".tools\hugo\hugo.exe" --minify --cleanDestinationDir
echo.
echo Build finished: public\
pause