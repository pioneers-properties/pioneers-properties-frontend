import React, { useState, useRef, useContext, useEffect } from 'react';
import { IoSend } from "react-icons/io5";
import { AiFillAudio } from "react-icons/ai";
import { BACKEND_URL } from "../../../redux/helper.js";
import { Context } from '../../../context/Context.js';
import { Box } from '@mui/material';
import "./messageInput.css";

const API_URL = `${BACKEND_URL}/api/chat-ai/`;

const getConversationId = () => {
  let id = localStorage.getItem('conversationId');
  if (!id) {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      id = crypto.randomUUID();
    } else {
      id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }
    localStorage.setItem('conversationId', id);
  }
  return id;
}

// User memory with 12-hour expiry
function getUserMemory(conversationId) {
  const raw = localStorage.getItem(`userMemory_${conversationId}`);
  if (!raw) return null;
  try {
    const obj = JSON.parse(raw);
    if (!obj.timestamp || Date.now() - obj.timestamp > 12 * 60 * 60 * 1000) {
      // Expired
      localStorage.removeItem(`userMemory_${conversationId}`);
      return null;
    }
    return obj.data;
  } catch {
    localStorage.removeItem(`userMemory_${conversationId}`);
    return null;
  }
}

function setUserMemory(conversationId, data) {
  localStorage.setItem(
    `userMemory_${conversationId}`,
    JSON.stringify({ data, timestamp: Date.now() })
  );
};

const HISTORY_KEY_PREFIX = 'chatHistory_';
const HISTORY_MAX_TURNS = 6;

function getHistory(conversationId) {
  const raw = localStorage.getItem(HISTORY_KEY_PREFIX + conversationId);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr;
  } catch {
    return [];
  }
}

function setHistory(conversationId, history) {
  localStorage.setItem(HISTORY_KEY_PREFIX + conversationId, JSON.stringify(history));
}

const MessageInput = () => {
  const {
    setChatBotMessages,
    isChatBotLoading,
    setIsChatBotLoading,
    isRecordingLoading,
    setIsRecordingLoading,
    colors,
    t,
    i18n,
    isLTR,
    chatBotMessages,
  } = useContext(Context);

  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const inputRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const conversationId = useRef(getConversationId()).current;
  // On mount, clean up expired memory
  useEffect(() => {
    getUserMemory(conversationId);
  }, [conversationId]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [chatBotMessages]);


  // Helper: detect fallback/company info responses
  function isFallbackOrCompanyInfo(text) {
    if (!text) return false;
    const fallbackPhrases = [
      "I couldn't confidently resolve what you meant.",
      "I'm sorry, but I don't have specific details about",
      "Company information: Pioneers Properties is a real estate agency in Dubai specializing in properties, projects, and developers."
    ];
    return fallbackPhrases.some(phrase => text.startsWith(phrase));
  }

  // Append message to UI and to localStorage history (only if meaningful)
  const appendMessage = (msg, forceHistory = false) => {
    setChatBotMessages(prev => [...prev, msg]);
    // Only store in history if not fallback/company info, or if forced
    if (msg.isAi && !forceHistory && isFallbackOrCompanyInfo(msg.text)) return;
    const history = getHistory(conversationId);
    const role = msg.isAi ? 'assistant' : 'user';
    // Prevent duplicate user messages in a row
    if (role === 'user' && history.length && history[history.length-1].role === 'user' && history[history.length-1].message === msg.text) return;
    history.push({ role, message: msg.text });
    setHistory(conversationId, history.slice(-HISTORY_MAX_TURNS));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
  appendMessage({ text: userMessage, isAi: false });

    // Optionally, you can store user memory here (example: last message)
    setUserMemory(conversationId, { lastMessage: userMessage });
    setIsChatBotLoading(true);

    try {
      // Get last N turns for context, filter out fallback/company info
      let history = getHistory(conversationId);
      history = history.filter(turn => !isFallbackOrCompanyInfo(turn.message));
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, conversationId, history }),
      });
      const data = await res.json();

      // Only append to history if not fallback/company info
      appendMessage({
        text: data.message,
        isAi: true,
        links: data.links || [],
        translations: data.translations || null,
        developers: data.developers || [],
        properties: data.properties || [],
        projects: data.projects || [],
      });
    } catch (err) {
      console.error('Chat error:', err);
      appendMessage({
        text: 'Sorry, there was an error processing your request.',
        isAi: true,
        links: [],
      });
    }
    finally {
      setIsChatBotLoading(false);
    }
  };

  const startRecording = async () => {
    if (isChatBotLoading) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };
      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        await sendAudioMessage(blob);
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Recording failed:', err);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const sendAudioMessage = async (audioBlob) => {
    if (isRecordingLoading) return;
    appendMessage({ text: 'Processing your voice message...', isAi: false });
    setIsRecordingLoading(true);
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'audio.wav');
      formData.append('conversationId', conversationId);

      const res = await fetch(`${API_URL}audio`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      appendMessage({
        text: data.message,
        isAi: true,
        audio: data.audio,
        links: data.links || [],
        translations: data.translations || null,
        developers: data.developers || [],
        properties: data.properties || [],
        projects: data.projects || [],
      });

      if (data.audio) {
        const audioEl = new Audio(`data:audio/mp3;base64,${data.audio}`);
        audioEl.play().catch(() => {});
      }
    } catch (err) {
      console.error('Audio message error:', err);
      appendMessage({
        text: 'Sorry, there was an error processing your audio message.',
        isAi: true,
        links: [],
      });
    } finally {
      setIsRecordingLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full flex flex-col items-center justify-center relative"
      style={{
        direction: i18n.language === 'en' ? 'rtl' : 'ltr',
        marginTop: "42px",
      }}
    >
      <Box
        className="mt-3 chat-bot-input-content w-full flex flex-col items-center absolute bottom-0 right-0"
        style={{
          direction: !isLTR ? 'rtl' : 'ltr',
          width: "90%",
          marginRight: !isLTR ? "40px" : "0px",
          marginLeft: isLTR ? "40px" : "0px",
        }}
      >
        <input
          ref={inputRef}
          style={{ borderRadius: "10px" }}
          type="text"
          value={input}
          placeholder={t("chat.placeholder")}
          required
          disabled={isChatBotLoading || isRecording}
          autoComplete="off"
          onChange={(e) => setInput(e.target.value)}
        />
      </Box>

      <button
        type="button"
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isRecordingLoading}
        style={{
          borderRadius: "10px",
          cursor: isRecordingLoading ? 'not-allowed' : 'pointer',
          backgroundColor: isRecordingLoading ? "var(--color-primary)" : colors.grey[500],
          color: colors.grey[900],
          boxShadow: isRecordingLoading ? 'none' : '0 2px 4px rgba(0, 0, 0, 0.1)',
          right: i18n.language === 'ar' ? '0' : 'auto',
          left: i18n.language === 'en' ? '0' : 'auto',
        }}
        className="absolute bottom-0 chat-bot-button-content inline-flex items-center justify-center w-10 h-10 focus:outline-none"
      >
        {isRecording ? 'Stop' : <AiFillAudio className="h-6 w-6" />}
      </button>

      <button
        type="submit"
        disabled={isChatBotLoading || !input.trim()}
        style={{
          borderRadius: i18n.language === 'ar' ? '10px 0 0 10px' : '0 10px 10px 0',
          cursor: isChatBotLoading || !input.trim() ? 'not-allowed' : 'pointer',
          backgroundColor: isChatBotLoading || !input.trim() ? colors.grey[500] : colors.yellowAccent[900],
          color: colors.grey[900],
          boxShadow: isChatBotLoading || !input.trim() ? 'none' : '0 2px 4px rgba(0, 0, 0, 0.1)',
          left: i18n.language === 'ar' ? '0' : 'auto',
          right: i18n.language === 'en' ? '0' : 'auto',
        }}
        className="absolute bottom-0 chat-bot-button-content inline-flex items-center justify-center w-10 h-10 focus:outline-none"
      >
        <IoSend className="h-6 w-6" style={{ rotate: i18n.language === 'ar' ? '180deg' : '0deg' }} />
      </button>
    </form>
  );
};

export default MessageInput;
