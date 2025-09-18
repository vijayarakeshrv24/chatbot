import { NextResponse } from "next/server";
import { model } from "@/lib/ai";

export async function POST(req) {
  try {
    const { messages } = await req.json();

    // Safety check
    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: "No messages provided" },
        { status: 400 }
      );
    }

    // Convert frontend messages into Gemini's format
    const contents = messages.map((msg) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));
    console.log(contents)
    const result = await model.generateContent({ contents });

    return NextResponse.json({
      reply: result.response.text(),
    });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate response", details: error.message },
      { status: 500 }
    );
  }
}
