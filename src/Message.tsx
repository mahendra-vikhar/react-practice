// PascalCasing ex. MessageComponent ✔️ always create new function to create componnet in react
// CamelCasing ex. messageComplonnet
// KebabCasing ex. message-component
// SnakeCasing ex. message_component
// ScreamingSnakeCasing ex. MESSAGE_COMPONENT

function Message() {
  // jsx: Javascript: Code
  const message = "Hello World";
  if (message)
    return <h2 className="h2 font-bold text-blue-500">Message: {message}</h2>;
  return <h2 className="h2">No Message Found</h2>
}


export default Message; 