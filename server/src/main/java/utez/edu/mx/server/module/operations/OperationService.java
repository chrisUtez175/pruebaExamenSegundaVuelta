package utez.edu.mx.server.module.operations;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import utez.edu.mx.server.Dto.NumDto;
import utez.edu.mx.server.utils.APIResponse;

@Service
public class OperationService {
    public ResponseEntity<APIResponse> doSuma(NumDto numDto) {
        APIResponse body = new APIResponse(
                "Operaciones",
                numDto.getNum1()+numDto.getNum2(),
                HttpStatus.OK
        );

        return new ResponseEntity<>(body, body.getStatus());
    }
}
