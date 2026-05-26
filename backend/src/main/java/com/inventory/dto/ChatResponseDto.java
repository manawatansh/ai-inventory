package com.inventory.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ChatResponseDto {

    private String reply;
    private String sessionId;
    private boolean aiEnabled;
}
