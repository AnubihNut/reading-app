package io.github.anubihnut.readingapp;

import org.junit.jupiter.api.Test;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ApplicationContext;
import org.springframework.context.ApplicationContextInitializer;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.core.env.MapPropertySource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.testcontainers.postgresql.PostgreSQLContainer;

import javax.sql.DataSource;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;

class FlywayMigrationTests {

    private static final PostgreSQLContainer POSTGRES = new PostgreSQLContainer("postgres:17.12-bookworm");

    static {
        POSTGRES.start();
    }

    @Test
    void migrationRunsOnceAndIsNotReappliedAfterApplicationRestart() {
        try (ConfigurableApplicationContext firstContext = startApplication()) {
            assertFlywayState(firstContext);
        }

        try (ConfigurableApplicationContext secondContext = startApplication()) {
            assertFlywayState(secondContext);
        }
    }

    private ConfigurableApplicationContext startApplication() {
        ApplicationContextInitializer<ConfigurableApplicationContext> testDatabaseProperties = context ->
                context.getEnvironment().getPropertySources().addFirst(new MapPropertySource(
                        "testcontainer", Map.of(
                                "spring.datasource.url", POSTGRES.getJdbcUrl(),
                                "spring.datasource.username", POSTGRES.getUsername(),
                                "spring.datasource.password", POSTGRES.getPassword())));

        return new SpringApplicationBuilder(ReadingAppApplication.class)
                .profiles("test")
                .initializers(testDatabaseProperties)
                .run();
    }

    private void assertFlywayState(ApplicationContext context) {
        JdbcTemplate jdbc = new JdbcTemplate(context.getBean(DataSource.class));
        Integer appliedV1 = jdbc.queryForObject(
                "SELECT count(*) FROM flyway_schema_history WHERE version = '1' AND success",
                Integer.class);
        String schemaComment = jdbc.queryForObject(
                "SELECT obj_description('public'::regnamespace, 'pg_namespace')",
                String.class);

        assertEquals(1, appliedV1);
        assertEquals("Reading App database objects are managed by Flyway.", schemaComment);
    }
}
