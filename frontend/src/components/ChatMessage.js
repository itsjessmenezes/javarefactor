import React from 'react';
import '../styles/App.css';

const ChatMessage = ({ message, type }) => {
  return (
    <div className={`message ${type}`}>
      <div className="message-bubble">
        {message.text.split('\n').map((line, i) => (
          <React.Fragment key={i}>
            {line}
            {i < message.text.split('\n').length - 1 && <br />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ChatMessage;

