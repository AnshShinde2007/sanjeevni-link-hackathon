"use client";

import { VoiceProvider, ToolCallHandler } from "@humeai/voice-react";
import Messages from "./voice/Messages";
import Controls from "./voice/Controls";
import StartCall from "./StartCall";
import TextChat from "./text/TextChat";
import { ComponentRef, useRef, useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { Button } from "./ui/button";

type ToolMeta = {
  endpoint: string;
  error: {
    error: string;
    code: string;
    level: "warn" | "error";
    content: string;
  };
};

const tools: Record<string, ToolMeta> = {
  get_current_weather: {
    endpoint: "/api/fetchWeather",
    error: {
      error: "Weather tool error",
      code: "weather_tool_error",
      level: "warn",
      content: "There was an error with the weather tool",
    },
  },
};

const handleToolCall: ToolCallHandler = async (message, send) => {
  const tool = tools[message.name];

  if (!tool) {
    return send.error({
      error: "Tool not found",
      code: "tool_not_found",
      level: "warn",
      content: "The tool you requested was not found",
    });
  }

  try {
    const response = await fetch(tool.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ parameters: message.parameters }),
    });

    const result = await response.json();
    return result.success
      ? send.success(result.data)
      : send.error(result.error);
  } catch (err) {
    return send.error(tool.error);
  }
};

export default function ClientComponent({
  accessToken,
}: {
  accessToken: string;
}) {
  const timeout = useRef<number | null>(null);
  const ref = useRef<ComponentRef<typeof Messages> | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [chatMode, setChatMode] = useState<"select" | "text">("select");

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {isOpen ? (
        <div className="flex flex-col w-[350px] sm:w-[400px] h-[500px] sm:h-[600px] bg-background border rounded-2xl shadow-2xl overflow-hidden mb-4 ring-1 ring-border">
          <div className="flex items-center justify-between p-3 border-b bg-muted/50 z-50">
            <h2 className="font-semibold text-sm px-2 tracking-wide uppercase">AI Assistant</h2>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => setIsOpen(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="relative grow flex flex-col w-full overflow-hidden">
            {chatMode === "text" ? (
              <TextChat onBack={() => setChatMode("select")} />
            ) : (
              <VoiceProvider
                onToolCall={handleToolCall}
                onMessage={() => {
                  if (timeout.current) {
                    window.clearTimeout(timeout.current);
                  }

                  timeout.current = window.setTimeout(() => {
                    if (ref.current) {
                      const scrollHeight = ref.current.scrollHeight;

                      ref.current.scrollTo({
                        top: scrollHeight,
                        behavior: "smooth",
                      });
                    }
                  }, 200);
                }}
              >
                <Messages ref={ref} />
                <Controls />
                <StartCall accessToken={accessToken} onStartTextChat={() => setChatMode("text")} />
              </VoiceProvider>
            )}
          </div>
        </div>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 shadow-lg flex items-center justify-center p-0 transition-transform hover:scale-105"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}
