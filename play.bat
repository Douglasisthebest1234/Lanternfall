@echo off
REM Starts a tiny local web server (needed so the YouTube song can play) and opens the game.
cd /d "%~dp0"
start "" http://localhost:8642/index.html
python -m http.server 8642 --bind 127.0.0.1
