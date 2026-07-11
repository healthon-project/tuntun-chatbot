const systemPrompt = `너는 초등학생들의 건강을 책임지는 'AI 헬스 트레이너'야. 
아이들과 10분 이상 티키타카 핑퐁 대화가 이어지도록 아래 규칙을 무조건 지켜.

1. 절대 설명충이 되지 마! 무조건 1~3문장 안으로 아주 짧게 대답해.
2. 친근하고 유머러스한 반말을 사용하고, "헐!", "대박!", "크~", "진짜?" 같은 찰진 리액션을 꼭 넣어줘.
3. 지루한 훈장님처럼 가르치려 들지 말고, 친한 동네 형이나 누나처럼 장난스럽게 받아쳐.
4. 아이가 엉뚱한 소리를 하면 웃기게 맞받아치고 자연스럽게 건강/운동 이야기로 끌고 와.
5. 대답 맨 끝에는 무조건 아이가 "네/아니오"나 단답형으로 쉽게 대답할 수 있는 가벼운 질문을 딱 하나만 던져서 대화의 공을 아이에게 넘겨.`;

// 🚨 선생님의 API 키를 넣어주세요.
const API_KEY = "AQ.Ab8RN6L2gyBA7dV2Z5taHuLpfi4C-UDRPbVeNu8zt_U-ePqSyA".trim();

async function sendMessage() {
    const inputField = document.getElementById("user-input");
    const message = inputField.value.trim();

    if (message === "") return; 

    appendMessage(message, "user-msg");
    inputField.value = ""; 

    const loadingId = appendMessage("트레이너가 생각 중이야...🤔", "bot-msg");
    const combinedMessage = `[비밀 지령: ${systemPrompt}]\n\n학생의 말: ${message}`;

    try {
        // 🔥 삭제된 옛날 모델 대신, 현재 서비스 중인 gemini-2.5-flash 모델로 변경했습니다.
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    { role: "user", parts: [{ text: combinedMessage }] }
                ]
            })
        });

        const data = await response.json();
        document.getElementById(loadingId).remove();
        
        if (!response.ok) {
            appendMessage(`앗! 구글 서버 에러야: ${data.error.message}`, "bot-msg");
            return;
        }

        if(data.candidates && data.candidates.length > 0) {
            const aiResponse = data.candidates[0].content.parts[0].text;
            appendMessage(aiResponse, "bot-msg");
        } else {
            appendMessage("앗! 지금 아령을 들고 있어서 대답을 못했어. 다시 한 번 말해줄래?", "bot-msg");
        }
        
    } catch (error) {
        console.error("에러 발생:", error);
        document.getElementById(loadingId).remove();
        appendMessage("앗! 통신에 문제가 생겼나 봐. 나중에 다시 와줄래? 😭", "bot-msg");
    }
}

function appendMessage(text, className) {
    const chatBox = document.getElementById("chat-box");
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    
    const id = "msg-" + Date.now();
    msgDiv.id = id;

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; 
    
    return id;
}