package org.egovframe.cloud.portalservice.api.code;

import java.util.List;

import org.egovframe.cloud.common.dto.RequestDto;
import org.egovframe.cloud.portalservice.api.code.dto.CodeListResponseDto;
import org.egovframe.cloud.portalservice.api.code.dto.CodeResponseDto;
import org.egovframe.cloud.portalservice.api.code.dto.CodeSaveRequestDto;
import org.egovframe.cloud.portalservice.api.code.dto.CodeUpdateRequestDto;
import org.egovframe.cloud.portalservice.domain.code.CodeRepository;
import org.egovframe.cloud.portalservice.service.code.CodeService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.tags.Tag;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;

/**
 * org.egovframe.cloud.portalservice.api.code.CodeApiController
 * <p>
 * 공통코드 CRUD 요청을 처리하는 REST API Controller
 *
 * @author 표준프레임워크센터 jaeyeolkim
 * @version 1.0
 * @since 2021/07/12
 *
 * <pre>
 * << 개정이력(Modification Information) >>
 *
 *     수정일        수정자           수정내용
 *  ----------    --------    ---------------------------
 *  2021/07/12    jaeyeolkim  최초 생성
 * </pre>
 */
@Tag(name = "Code API", description = "공통코드 관리 API")
@RequiredArgsConstructor // final이 선언된 모든 필드를 인자값으로 하는 생성자를 대신 생성하여, 빈을 생성자로 주입받게 한다.
@RestController
public class CodeApiController {

    private final CodeService codeService;
    private final CodeRepository codeRepository;

    /**
     * 공통코드 목록 조회
     *
     * @param requestDto
     * @param pageable
     * @return
     */
    @GetMapping("/api/v1/codes")
    public Page<CodeListResponseDto> findAllByKeyword(RequestDto requestDto, Pageable pageable) {
        return codeRepository.findAllByKeyword(requestDto, pageable);
    }

    /**
     * 공통코드 목록 - parentCodeId 가 없는 상위공통코드
     *
     * @return
     */
    @GetMapping("/api/v1/codes-parent")
    public List<CodeResponseDto> findAllParent() {
        return codeRepository.findAllParent();
    }

    /**
     * 공통코드 단건 조회
     *
     * @param codeId
     * @return
     */
    @GetMapping("/api/v1/codes/{codeId}")
    public CodeResponseDto findByCodeId(@PathVariable("codeId") String codeId) {
        return codeService.findByCodeId(codeId);
    }

    /**
     * 공통코드 등록
     *
     * @param requestDto
     * @return
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/api/v1/codes")
    @ResponseStatus(HttpStatus.CREATED)
    public String save(@RequestBody @Valid CodeSaveRequestDto requestDto) {
        return codeService.save(requestDto);
    }

    /**
     * 공통코드 수정
     *
     * @param codeId
     * @param requestDto
     * @return
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/api/v1/codes/{codeId}")
    public String update(@PathVariable("codeId") String codeId, @RequestBody @Valid CodeUpdateRequestDto requestDto) {
        return codeService.update(codeId, requestDto);
    }

    /**
     * 사용여부 toggle
     *
     * @param codeId
     * @param useAt
     * @return
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/api/v1/codes/{codeId}/toggle-use")
    public String updateUseAt(@PathVariable("codeId") String codeId, @RequestParam boolean useAt) {
        return codeService.updateUseAt(codeId, useAt);
    }

    /**
     * 공통코드 삭제
     *
     * @param codeId
     */
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/api/v1/codes/{codeId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("codeId") String codeId) {
        codeService.delete(codeId);
    }

}
