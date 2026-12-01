import React, { useEffect, useRef, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useApp } from '../context/AppContext';

export function MessagesNotificationsPage() {
  const {
    conversations,
    notifications,
    sendChatMessage,
    markAllNotificationsRead,
    markNotificationRead,
    navigate,
  } = useApp();

  const [selectedConvId, setSelectedConvId] = useState<string>(conversations[0]?.id ?? 'conv-1');
  const [messageFilter, setMessageFilter] = useState('');
  const [draft, setDraft] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const filteredConversations = conversations.filter((c) => {
    const q = messageFilter.trim().toLowerCase();
    return (
      !q ||
      c.participantName.toLowerCase().includes(q) ||
      c.messages.some((m) => m.text.toLowerCase().includes(q))
    );
  });

  const activeConversation =
    conversations.find((c) => c.id === selectedConvId) ?? conversations[0];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages.length, selectedConvId]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeConversation) return;
    sendChatMessage(activeConversation.id, draft);
    setDraft('');
  };

  return (
    <AppShell pageTitle="Messages & Notifications" variant="student">
      {/* Split Messaging + Notifications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Conversation List */}
        <section className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-md flex flex-col overflow-hidden">
          <div className="p-4 border-b border-outline-variant">
            <h2 className="text-[14px] font-semibold text-on-surface mb-2">Conversations</h2>
            <input
              type="search"
              value={messageFilter}
              onChange={(e) => setMessageFilter(e.target.value)}
              placeholder="Filter messages..."
              className="w-full rounded border border-outline-variant bg-surface-container-low px-4 py-1.5 text-[13px] text-on-surface"
            />
          </div>
          <div className="divide-y divide-outline-variant">
            {filteredConversations.map((conv) => {
              const isSelected = activeConversation?.id === conv.id;
              const lastMsg = conv.messages[conv.messages.length - 1];
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedConvId(conv.id)}
                  className={`w-full text-left p-4 flex items-start gap-2.5 transition-colors ${
                    isSelected
                      ? 'bg-primary-container/50'
                      : 'hover:bg-surface-container-low'
                  }`}
                >
                  <Avatar
                    src={conv.avatarUrl}
                    alt={conv.participantName}
                    className="w-10 h-10 rounded-full object-cover border border-outline-variant"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-[13px] font-semibold text-on-surface truncate">
                        {conv.participantName}
                      </p>
                      <span className="text-[12px] text-on-surface-variant tabular-nums shrink-0">
                        {conv.lastTimestamp}
                      </span>
                    </div>
                    <p className="text-[13px] text-on-surface-variant truncate">
                      {lastMsg?.text ?? ''}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Chat Window */}
        <section className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-md flex flex-col justify-between min-h-[480px]">
          <div className="p-4 border-b border-outline-variant flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-semibold text-on-surface">
                {activeConversation?.participantName}
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                {activeConversation?.participantMeta}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('mentorship')}
              className="text-[12px] font-medium text-secondary hover:underline shrink-0"
            >
              View Mentor
            </button>
          </div>

          <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto max-h-[420px]">
            {activeConversation?.messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] p-4 rounded-md ${
                  msg.sender === 'me'
                    ? 'self-end bg-primary text-on-primary'
                    : 'self-start bg-surface-container-low border border-outline-variant text-on-surface'
                }`}
              >
                <p className="text-[14px]">{msg.text}</p>
                <span
                  className={`text-[11px] font-medium mt-1 block tabular-nums ${
                    msg.sender === 'me' ? 'text-on-primary/80' : 'text-on-surface-variant'
                  }`}
                >
                  {msg.time}
                </span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={handleSend}
            className="p-4 border-t border-outline-variant flex items-center gap-2"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 rounded border border-outline-variant bg-surface-container-low px-4 py-2 text-[14px] text-on-surface focus:bg-surface-container-lowest focus:border-secondary focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium"
            >
              Send
            </button>
          </form>
        </section>

        {/* Notification Centre */}
        <section className="lg:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-on-surface">Notifications</h2>
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="text-[11px] font-medium text-secondary hover:underline"
            >
              Mark all read
            </button>
          </div>
          <div className="flex flex-col gap-2 max-h-[440px] overflow-y-auto">
            {notifications.map((notif) => (
              <button
                key={notif.id}
                type="button"
                onClick={() => markNotificationRead(notif.id)}
                className={`text-left p-2.5 rounded border border-outline-variant transition-colors ${
                  notif.unread ? 'bg-primary-container/40' : 'bg-surface-container-low'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-on-surface">{notif.title}</p>
                  <span className="text-[11px] text-on-surface-variant shrink-0">
                    {notif.timestamp}
                  </span>
                </div>
                <p className="text-[13px] text-on-surface-variant mt-0.5">{notif.body}</p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
