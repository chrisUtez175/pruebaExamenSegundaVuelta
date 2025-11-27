package utez.edu.mx.server.module.operations;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utez.edu.mx.server.Dto.NumDto;
import utez.edu.mx.server.utils.APIResponse;

@RestController
@RequestMapping("/api-calc")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class OperationController {
    private final OperationService operationService;

    @PostMapping("/suma")
    public ResponseEntity<APIResponse> doSuma(@RequestBody NumDto numDto) {
        return operationService.doSuma(numDto);

    }
}
