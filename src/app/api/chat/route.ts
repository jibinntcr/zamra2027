import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import {
  generateZamraChatReply,
  type ChatLanguage,
  type ChatTurnMessage
} from "@/lib/zamra-chat-engine";
import { appendChatLogRecord } from "@/lib/backend-store";

export async function POST(req: NextRequest) {
  const startedAt = performance.now();

  try {
    const body = await req.json();
    const message = String(body.message ?? "").trim();
    const sessionId =
      String(body.sessionId ?? "").trim().slice(0, 64) || "anon";
    const preferredLanguage: ChatLanguage =
      body.language === "ml" ? "ml" : "en";
    const history: ChatTurnMessage[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (item: unknown): item is ChatTurnMessage =>
              Boolean(item) &&
              typeof item === "object" &&
              ((item as ChatTurnMessage).role === "user" ||
                (item as ChatTurnMessage).role === "assistant") &&
              typeof (item as ChatTurnMessage).content === "string"
          )
          .slice(-6)
      : [];

    if (!message) {
      return NextResponse.json(
        { ok: false, error: "Please enter a question." },
        { status: 400 }
      );
    }

    const response = await generateZamraChatReply({
      message,
      history,
      preferredLanguage
    });

    await appendChatLogRecord({
      sessionId,
      language: response.language,
      userMessage: message,
      assistantReply: response.reply,
      intent: response.intent,
      engine: response.engine
    });

    metric("chat.message", 1, {
      outcome: "success",
      language: response.language,
      intent: response.intent,
      engine: response.engine
    });

    return NextResponse.json({
      ok: true,
      ...response
    });
  } catch (error) {
    metric("chat.message", 1, { outcome: "error" });
    const errMsg =
      error instanceof Error
        ? error.message
        : "Unable to process concierge message.";
    return NextResponse.json({ ok: false, error: errMsg }, { status: 500 });
  } finally {
    metric("chat.duration_ms", performance.now() - startedAt);
  }
}
