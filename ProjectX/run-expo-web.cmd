@echo off
cd /d "%~dp0"
npm.cmd run web -- --port 8081 > expo-web.log 2> expo-web.err.log
