# Spring Boot Test1 Project

## Commands

### Build & Run
```bash
mvn clean package              # Build JAR
mvn spring-boot:run            # Run dev server
java -jar target/test1-0.0.1-SNAPSHOT.jar  # Run JAR
```

### Test
```bash
mvn test                       # Run all tests
mvn test -Dtest=Test1ApplicationTests  # Single test class
```

## Project Structure
- `src/main/java/com/example/test1/` - Application entrypoint
- `src/main/resources/application.properties` - Config (only `spring.application.name=test1`)
- `src/test/java/com/example/test1/` - JUnit/Spring Boot test classes

## Dependencies
- Spring Boot 3.2.0 (parent)
- Java 17
- Spring Web, Spring Boot Starter, Spring Boot Test

## Notes
- Minimal project - no custom packages or external dependencies
- Standard Spring Boot conventions apply
- No CI/CD, linting, or formatting configs present
