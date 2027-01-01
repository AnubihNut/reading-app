package io.github.anubihnut.readingapp;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
class ReadingAppApplicationTests extends PostgresTestContainerSupport {

    @Test
    void contextLoads() {
    }
}
