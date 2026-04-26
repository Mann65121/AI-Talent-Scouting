function initials(name = "C") {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

export default function ConversationModal({ conversation = [], candidateName = "Candidate" }) {
  return (
    <div className="space-y-5">
      {conversation.map((message, index) => {
        const recruiter = message.role === "recruiter";
        return (
          <div key={`${message.role}-${index}`} className={`flex items-end gap-3 ${recruiter ? "justify-end" : "justify-start"}`}>
            {!recruiter && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-xs font-black text-white">
                {initials(candidateName)}
              </div>
            )}
            <div className={`max-w-[78%] ${recruiter ? "items-end" : "items-start"} flex flex-col`}>
              <div className={`mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider ${recruiter ? "text-indigo-200" : "text-gray-500"}`}>
                <span>{recruiter ? "Recruiter" : candidateName}</span>
                <span>Message {index + 1} of {conversation.length}</span>
              </div>
              <div className={recruiter ? "chat-recruiter" : "chat-candidate"}>{message.message}</div>
            </div>
            {recruiter && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-black text-white">
                R
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
