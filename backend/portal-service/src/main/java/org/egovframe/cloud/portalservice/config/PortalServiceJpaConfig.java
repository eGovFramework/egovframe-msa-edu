package org.egovframe.cloud.portalservice.config;

import javax.sql.DataSource;

import org.egovframe.cloud.servlet.config.UserAuditAware;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateProperties;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateSettings;
import org.springframework.boot.autoconfigure.orm.jpa.JpaProperties;
import org.springframework.boot.orm.jpa.EntityManagerFactoryBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.domain.AuditorAware;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.transaction.PlatformTransactionManager;

import com.querydsl.jpa.impl.JPAQueryFactory;

import javax.persistence.EntityManager;
import javax.persistence.EntityManagerFactory;

/**
 * JPA Configuration for portal-service
 * Includes repositories from both portal-service and common module
 */
@Configuration
@EnableJpaAuditing(auditorAwareRef = "userAuditAware")
@EnableJpaRepositories(
    basePackages = {
        "org.egovframe.cloud.servlet.domain",
        "org.egovframe.cloud.portalservice.domain"
    },
    entityManagerFactoryRef = "entityManagerFactory",
    transactionManagerRef = "transactionManager"
)
public class PortalServiceJpaConfig {

    @Bean
    AuditorAware<String> userAuditAware() {
        return new UserAuditAware();
    }

    @Primary
    @Bean(name = "entityManagerFactory")
    LocalContainerEntityManagerFactoryBean entityManagerFactory(
            EntityManagerFactoryBuilder builder,
            DataSource dataSource,
            JpaProperties jpaProperties,
            HibernateProperties hibernateProperties) {
        // Spring Boot 2.7 의 EntityManagerFactoryBuilder 는 spring.jpa.properties 만 전달하므로
        // spring.jpa.hibernate.* (ddl-auto, naming strategy) 를 직접 계산하여 넘긴다. (Boot 3 은 builder 가 자동 포함)
        return builder
                .dataSource(dataSource)
                .properties(hibernateProperties.determineHibernateProperties(
                        jpaProperties.getProperties(), new HibernateSettings()))
                .packages(
                    "org.egovframe.cloud.servlet.domain",
                    "org.egovframe.cloud.portalservice.domain"
                )
                .persistenceUnit("default")
                .build();
    }

    @Primary
    @Bean(name = "transactionManager")
    PlatformTransactionManager transactionManager(
            @Qualifier("entityManagerFactory") EntityManagerFactory entityManagerFactory) {
        return new JpaTransactionManager(entityManagerFactory);
    }

    @Bean
    JPAQueryFactory jpaQueryFactory(EntityManager entityManager) {
        return new JPAQueryFactory(entityManager);
    }

}
