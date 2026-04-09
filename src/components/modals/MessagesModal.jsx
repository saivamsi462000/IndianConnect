export default function MessagesModal({ conversations, chatContext, setChatContext, activeConversation, messageText, setMessageText, onSend, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="chat-modal">
        <div className="chat-sidebar">
          <h3>Chats</h3>
          <div className="chat-list">
            {conversations.map((chat) => (
              <div key={chat.name} className="chat-item" onClick={() => setChatContext({ title: chat.name, type: chat.meta, user: chat.name })}>
                <div className="chat-avatar">{chat.name[0]}</div>
                <div className="chat-info">
                  <div>{chat.name}</div>
                  <div className="muted small">{chat.meta}</div>
                </div>
                {chat.unread > 0 && <div className="mini-badge">{chat.unread}</div>}
              </div>
            ))}
          </div>
        </div>

        <div className="chat-main">
          <div className="chat-header">
            <div className="chat-title">{chatContext.title}</div>
            <div className="muted small">{chatContext.type}</div>
          </div>
          <div className="chat-messages">
            {activeConversation?.messages.map((message, index) => (
              <div key={`${message.sender}-${index}`} className={message.sender === 'me' ? 'bubble me' : 'bubble them'}>
                {message.text}
              </div>
            ))}
          </div>
          <div className="chat-input-row">
            <input value={messageText} onChange={(e) => setMessageText(e.target.value)} placeholder="Type a message..." />
            <button onClick={onSend} className="pink-btn">Send</button>
          </div>
        </div>

        <button className="chat-close ghost-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
