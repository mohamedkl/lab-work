function SecretMessage() {
  let message = "";

  function updateMessage(newMessage) {
    message = newMessage;
  }

  function readMessage() {
    return message;
  }

  return {
    updateMessage,
    readMessage,
  };
}

const secretMessage = SecretMessage();

secretMessage.updateMessage("ko");
console.log(secretMessage.readMessage()); // Output: Hello, world!

secretMessage.updateMessage("New secret message!");
console.log(secretMessage.readMessage()); // Output: New secret message!