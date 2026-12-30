@echo off
setlocal
set "MAVEN_VERSION=3.9.12"
set "MAVEN_HOME=%~dp0.mvn\wrapper\dists\apache-maven-%MAVEN_VERSION%"
set "MAVEN_BIN=%MAVEN_HOME%\apache-maven-%MAVEN_VERSION%\bin\mvn.cmd"
if not exist "%MAVEN_BIN%" (
  echo Downloading Apache Maven %MAVEN_VERSION% for this project...
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $url='https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.12/apache-maven-3.9.12-bin.zip'; $root=Join-Path '%~dp0' '.mvn\wrapper\dists\apache-maven-3.9.12'; New-Item -ItemType Directory -Force -Path $root | Out-Null; $zip=Join-Path $root 'apache-maven-3.9.12-bin.zip'; Invoke-WebRequest -Uri $url -OutFile $zip; Expand-Archive -LiteralPath $zip -DestinationPath $root -Force; Remove-Item -LiteralPath $zip -Force"
  if errorlevel 1 exit /b 1
)
call "%MAVEN_BIN%" %*
exit /b %ERRORLEVEL%
