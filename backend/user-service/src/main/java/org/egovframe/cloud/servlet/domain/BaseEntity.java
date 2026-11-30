package org.egovframe.cloud.servlet.domain;

import java.time.LocalDateTime;

import javax.persistence.Column;
import javax.persistence.EntityListeners;
import javax.persistence.MappedSuperclass;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import lombok.Getter;

/**
 * org.egovframe.cloud.servlet.domain.BaseEntity
 * <p>
 * JPA Entity 클래스들이 BaseEntity 를 상속할 경우 생성자/생성일시/수정자/수정일시 필드가 컬럼으로 인식된다.
 * 실행환경 4.3.2 의 org.egovframe.rte.psl.data.jpa 에는 감사(Auditing) 기반 엔티티 클래스가 없으므로
 * 감사 필드를 서비스 템플릿에 직접 정의한다. (5.x 의 EgovBaseEntity 와 동일한 필드/컬럼 구성)
 *
 * <pre>
 * | 필드         | 컬럼             |
 * |--------------|------------------|
 * | createdBy    | created_by       |
 * | createdDate  | created_date     |
 * | modifiedBy   | last_modified_by |
 * | modifiedDate | modified_date    |
 * </pre>
 *
 * @author 표준프레임워크센터 jaeyeolkim
 * @version 1.0
 * @since 2021/06/30
 *
 * <pre>
 * ===== 개정이력(Modification Information) =====
 *
 *     수정일        수정자           수정내용
 *  ----------    --------    ---------------------------
 *  2021/06/30    jaeyeolkim  최초 생성
 *  2026/10/13    eGovFrame   공통모듈(egovframe-cloud-module-common)에서 서비스 템플릿으로 이동
 *  2026/11/08    eGovFrame   실행환경 4.3.2 전환 - 감사 필드를 직접 정의 (EgovBaseEntity 는 5.x 전용)
 * </pre>
 */
@Getter
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class) // Auditing 기능 포함
public abstract class BaseEntity {

    @CreatedBy
    @Column(name = "created_by", updatable = false, length = 100)
    private String createdBy;

    @CreatedDate
    @Column(name = "created_date", updatable = false)
    private LocalDateTime createdDate;

    @LastModifiedBy
    @Column(name = "last_modified_by", length = 100)
    private String modifiedBy;

    @LastModifiedDate
    @Column(name = "modified_date")
    private LocalDateTime modifiedDate;

}
