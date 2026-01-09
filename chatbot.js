/**
 * chatbot.js - Fashion Assistant Widget
 * Integrates with siteConfig to answer basic questions.
 */

(function() {
    // Create Widget HTML
    const container = document.getElementById('chatbot-container');
    if(!container) return;

    const styles = `
        <style>
            .chat-window { width: 320px; height: 450px; background: white; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); display: flex; flex-direction: column; overflow: hidden; transform: scale(0); transform-origin: bottom right; transition: transform 0.3s ease; position: absolute; bottom: 60px; right: 0; }
            .chat-window.open { transform: scale(1); }
            .chat-header { background: #1e3a8a; color: white; padding: 15px; font-weight: bold; display: flex; justify-content: space-between; align-items: center; }
            .chat-body { flex: 1; padding: 15px; overflow-y: auto; background: #f8fafc; font-size: 14px; }
            .chat-footer { padding: 10px; border-top: 1px solid #eee; display: flex; }
            .chat-input { flex: 1; border: 1px solid #ddd; padding: 8px 12px; border-radius: 20px; outline: none; font-size: 13px; }
            .chat-send { background: #1e3a8a; color: white; border: none; width: 32px; height: 32px; border-radius: 50%; margin-left: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
            .msg { margin-bottom: 10px; max-width: 80%; padding: 8px 12px; border-radius: 12px; line-height: 1.4; }
            .msg.bot { background: #e2e8f0; color: #1e293b; border-bottom-left-radius: 2px; align-self: flex-start; }
            .msg.user { background: #1e3a8a; color: white; border-bottom-right-radius: 2px; align-self: flex-end; margin-left: auto; }
            .chat-btn { width: 50px; height: 50px; background: #1e3a8a; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer; box-shadow: 0 4px 10px rgba(30, 58, 138, 0.3); transition: transform 0.2s; }
            .chat-btn:hover { transform: scale(1.1); }
        </style>
    `;

    const html = `
        ${styles}
        <div class="chat-window" id="chat-window">
            <div class="chat-header">
                <span>Fashion Assistant</span>
                <button onclick="toggleChat()" class="text-white opacity-75 hover:opacity-100">&times;</button>
            </div>
            <div class="chat-body" id="chat-messages">
                <div class="msg bot">Xin chào! Em có thể giúp gì cho anh/chị hôm nay ạ?</div>
            </div>
            <div class="chat-footer">
                <input type="text" id="chat-input" class="chat-input" placeholder="Nhập tin nhắn..." onkeypress="handleEnter(event)">
                <button class="chat-send" onclick="sendMessage()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button>
            </div>
        </div>
        <div class="chat-btn" onclick="toggleChat()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </div>
    `;

    container.innerHTML = html;

    // Logic
    window.toggleChat = function() {
        document.getElementById('chat-window').classList.toggle('open');
    };

    window.handleEnter = function(e) {
        if(e.key === 'Enter') sendMessage();
    };

    window.sendMessage = function() {
        const input = document.getElementById('chat-input');
        const txt = input.value.trim();
        if(!txt) return;

        addMsg(txt, 'user');
        input.value = '';
        
        // Simulate bot thinking
        setTimeout(() => {
            const reply = getBotReply(txt);
            addMsg(reply, 'bot');
        }, 600);
    };

    function addMsg(txt, type) {
        const div = document.createElement('div');
        div.className = `msg ${type}`;
        div.innerText = txt;
        const body = document.getElementById('chat-messages');
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function getBotReply(question) {
        const lowerQ = question.toLowerCase();
        const config = JSON.parse(localStorage.getItem('siteConfig')) || {};
        
        if(lowerQ.includes('giá') || lowerQ.includes('bao nhiêu')) {
            return "Dạ giá sản phẩm bên em dao động từ 500k - 1.5tr tùy mẫu ạ. Anh/chị đang quan tâm đồ Nam hay Nữ ạ?";
        }
        if(lowerQ.includes('địa chỉ') || lowerQ.includes('ở đâu')) {
            return `Dạ shop em ở ${config.contact.address} ạ.`;
        }
        if(lowerQ.includes('sđt') || lowerQ.includes('điện thoại') || lowerQ.includes('liên hệ')) {
            return `Hotline bên em là ${config.contact.phone} ạ.`;
        }
        if(lowerQ.includes('nam') || lowerQ.includes('nữ')) {
            return "Dạ anh/chị có thể xem các mẫu mới nhất ở mục 'Bộ sưu tập' ngay trên trang chủ ạ!";
        }
        if(lowerQ.includes('tư vấn')) {
            return "Dạ anh/chị để lại SĐT vào mục 'Liên hệ' bên dưới, nhân viên bên em sẽ gọi lại ngay ạ.";
        }
        return "Dạ em chưa hiểu rõ lắm, anh/chị có thể để lại thông tin liên hệ để bên em tư vấn kỹ hơn không ạ?";
    }
})();