import { useState } from "react";

function MessageOutput({ message, deleteMessage }) {
  return (
    <div class="board">
      <div className="message">
        <h1>{message}</h1>
        <button className="delete-button" onClick={deleteMessage}>
          x
        </button>
      </div>
    </div>
  );
}

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [message, setMessage] = useState([]);

  const addMessage = () => {
    setMessage([...message, { id: message.length + 1, text: messageText }]);
    setMessageText("");
  };

  const deleteMessage = (id) => {
    setMessage(message.filter((message) => message.id !== id));
  };

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={addMessage}>
          Submit
        </button>
      </div>
      {message.map((text) => (
        <MessageOutput
          message={text.text}
          key={text.id}
          deleteMessage={() => deleteMessage(text.id)}
        />
      ))}
    </div>
  );
}

export default MessageBoard;
