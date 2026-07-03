const ErrorMessage = ({ title = "Something went wrong", messages = [] }) => {
  const messageList = Array.isArray(messages) ? messages : [messages].filter(Boolean);

  if (messageList.length === 0) {
    return null;
  }

  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-800 shadow-sm sm:px-5"
    >
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {messageList.map((message, index) => (
          <li key={`${message}-${index}`}>{message}</li>
        ))}
      </ul>
    </div>
  );
};

export default ErrorMessage;
