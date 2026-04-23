@echo off
set "PATH=%PATH%;C:\Program Files\nodejs"
echo Starting npm install...
node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install
echo NPM install completed!
if exist node_modules (
    echo node_modules exists!
    dir /b node_modules | findstr /c:"vite"
) else (
    echo ERROR: node_modules not found!
)
