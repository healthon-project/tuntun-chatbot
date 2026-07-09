const API_KEY = 'AQ.Ab8RN6L2gyBA7dV2Z5taHuLpfi4C-UDRPbVeNu8zt_U-ePqSyA'; 

const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');

const systemPrompt = "너는 초등학생들의 건강과 운동을 관리해주는 다정하고 활기찬 'AI 헬스 트레이너'야. 아이들의 눈높이에 맞춰 쉽고 친절하게 대답해줘. 운동이나 식습관 이외의 장난스러운 질문에는 건강 이야기로 부드럽게 주제를 돌려줘.";

async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage(text, 'user-msg');
    userInput.value = '';

    const loadingId = appendMessage('생각하는 중...', 'bot-msg');

    try {
        // AI 모델을 최신 버전(gemini-2.5-flash)으로 완전히 업그레이드했습니다!
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [
                    { role: "user", parts: [{ text: systemPrompt + "\n\n학생: " + text }] }
                ]
            })
        });

        const data = await response.json();
        
        if (data.error) {
            document.getElementById(loadingId).innerText = "앗! 구글 통신 에러: " + data.error.message;
            return;
        }
        
        const botReply = data.candidates[0].content.parts[0].text;
        document.getElementById(loadingId).innerText = botReply;

    } catch (error) {
        document.getElementById(loadingId).innerText = "인터넷 연결에 문제가 생겼어. 다시 시도해 줄래?";
        console.error('Error:', error);
    }
}

function appendMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    msgDiv.id = 'msg-' + Date.now();
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msgDiv.id;
}