# Backend

Spring Boot REST API for Reading App. The application is organized as a
feature-based modular monolith under `io.github.anubihnut.readingapp`, with
planned identity, catalogue, library, reading, and statistics features.

## Requirements

- JDK 21
- Network access on the first Maven Wrapper run to download Maven and project
  dependencies

No global Maven installation or Docker service is required. The Maven
distribution is pinned to 3.9.12 in `.mvn/wrapper/maven-wrapper.properties`.

## Build and test (PowerShell)

Run from this directory:

```powershell
.\mvnw.cmd clean verify
.\mvnw.cmd test
```

## Run locally

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

The server listens on port 8080. The health endpoint is available at
`http://localhost:8080/actuator/health`.

## Run the executable JAR

```powershell
java -jar .\target\reading-app-backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=local
```

Only the Actuator health endpoint is exposed over HTTP. Health component details
are hidden. The test profile uses an ephemeral server port for tests.
