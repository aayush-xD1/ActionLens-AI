@echo off
cd /d "%~dp0"
where py >nul 2>&1
if %errorlevel%==0 (
 py -3 launch.py
) else (
 python launch.py
)
if errorlevel 1 echo Install Python 3 from https://www.python.org/downloads/ and try again.
pause
