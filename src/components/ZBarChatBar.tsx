'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Menu, Paperclip, Send } from 'lucide-react';

type Props = {
  onSend?: (text: string) => void;
  onAttach?: (file: File) => void;
  onOpenSidebar?: () => void;
};

export default function ZBarChatBar({ onSend, onAttach, onOpenSidebar }: Props) {
  const [text, setText] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const taRef = useRef<HTMLInputElement | null>(null);

  // autosize textarea
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight}px`;
  }, [text]);

  function handleSend() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
    setText('');
    if (taRef.current) taRef.current.style.height = 'auto';
  }

  function handleAttachClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) onAttach?.(f);
    e.currentTarget.value = '';
  }

  return (
    // safe-area bottom for iOS
    <div
      className="fixed inset-x-0 bottom-0 z-50 p-4 pointer-events-none bg-white z-[100]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto max-w-3xl pointer-events-auto bg-black text-white rounded-3xl px-3 py-2 flex items-center gap-3 shadow-xl mb-[60px]">
        {/* Sidebar / menu */}
        <button
          aria-label="Open menu"
          onClick={() => onOpenSidebar?.()}
          className="p-2 rounded-full hover:bg-white/10 cursor-pointer "
        >
          <Menu className="w-5 h-5" />
          {/* Hello Test QA*/}
        </button>

        {/* Attach */}
        <button
          aria-label="Attach file"
          onClick={handleAttachClick}
          className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
        >
          <Paperclip className="w-5 h-5" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*,video/*,application/pdf"
          onChange={handleFileChange}
        />

        {/* Input */}
        <div className="flex-1">
          <input
            ref={taRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask ZBar Anything"
            className="w-full resize-none bg-white text-black rounded-full px-4 py-3 outline-none placeholder:text-black/50"
            aria-label="Ask ZBar Anything"
          />
        </div>

        {/* Send */}
        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className={`p-3 rounded-full ml-1 transition ${
            text.trim() ? 'bg-white text-black cursor-pointer' : 'bg-white/20 text-white/60 cursor-not-allowed'
          }`}
          aria-label="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
