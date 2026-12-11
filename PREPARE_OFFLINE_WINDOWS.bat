@echo off
cd /d "%~dp0"
where py >nul 2>&1
if %errorlevel%==0 (
 py -3 prepare_offline.py
) else (
 python prepare_offline.py
)
pause
