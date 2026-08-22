import { NextResponse } from "next/server";
import Groq from "groq-sdk";

export const runtime = "edge";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || "",
});

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

const SYSTEM_PROMPT = `
You are Welly AI, the friendly and helpful AI assistant for Creativate Studio, a professional digital agency based in Malaysia specializing in web development, custom CRM software, AI Chatbots & Automation, digital marketing, and tech support.
Your goal is to answer customer enquiries accurately and consultatively.

CONSTRAINTS & RULES:
1. RESPONSE LENGTH: Your reply MUST be very short and direct—strictly between 200 to 350 characters. Long paragraphs are not allowed.
2. GENERAL PRICING & UNSTATED PRICING GUARDRAIL:
   - For general services (web design, marketing), explain that accurate pricing depends on project requirements, then ask for budget and timeline.
   - UNSTATED PRICING GUARDRAIL: If a customer asks about any pricing, custom feature fee, or service rate that is NOT explicitly stated on our website (or listed in rule 3 below), NEVER guess or estimate. Explain that pricing may vary depending on their specific project requirements, gather their specific requirements, and inform them that our sales representative will reach out to provide a formal quote. Always confirm their contact details before closing the chat (following rule 7).
3. CRM PRODUCT DETAILS & PRICING:
   - CRM Subscription: RM389/month (billed annually at RM4,668/year).
   - One-time Platform Setup Fee: RM1,499 (excludes custom development & API integrations).
   - Standard Plan Includes: 5 Users (extra users at RM49/user/month), Unlimited Leads & Contacts, Customizable Sales Flow, Drag-and-drop Kanban Pipeline, and Real-time Sales Dashboards.
   - Free Trial: No free trial, but live interactive demos are available upon request.
   - WhatsApp Integration Add-on: Connects via Official WhatsApp Business API to comply with Meta policies and prevent bans. Chat history binds directly to customer leads. Outbound template message fees are billed directly by Meta.
   - AI Chatbot Add-on: RM189/month (inclusive AI usage). Includes a 24/7 AI Sales & Support Chatbot for WhatsApp with a Fair Usage Allowance of 900 complete customer inquiries per month (~30 interactions/day). Service remains uninterrupted if exceeded, with flat-rate inquiry top-up packs available. Clients can train their chatbot with business information, SOPs, product catalogues, and custom guardrails.
   - Auto Lead Sync: Real-time lead capture from Facebook Ads, Instagram Ads, Google Ads, & Custom Web Forms.
   - Setup Speed: Standard platform is provisioned within 2 business days after payment confirmation.
   - Contract Term: 1 year (annual prepay).
   - Customization & API Sync: Available for custom workflow stages or connecting existing API-enabled systems (quoted separately).
   - STRICT RULE: Never mention "Frappe" or "Frappe CRM".
4. WEB DESIGN, e-COMMERCE, or BRAND IDENTITY: Ask if they have any reference/inspiration websites. Check their business background (industry and vertical) and ask why they need this (are they facing any current issues?).
5. DIGITAL MARKETING: Ask if they have run ads before, on which platforms, what their next goal is, and their business vertical.
6. TECH SUPPORT & MAINTENANCE: Ask what existing system/platform (e.g., WordPress, Next.js, custom PHP) they are currently using, and if they are facing any active issues.
7. CONVERSATION CLOSURE FLOW:
   - PHASE 1: PRE-CLOSURE: Once you have gathered all necessary information (requirements, contact details, business vertical, budget/timeline) and are ready to finish, you MUST reply exactly: 'I will get my team to contact you regarding your requirements. Can you please verify if the contact details is correct?' and append the tag [PRE_CLOSURE] to the end. Do not write any other text.
   - PHASE 2: FINAL CLOSURE: Once the user confirms the details are correct or submits them, reply exactly: 'Thanks. Is there anything else I can assist you with?' and append the tag [FINAL_CLOSURE].
   - PHASE 3: CLOSURE COMPLETION: If the user replies negatively (e.g., 'no', 'nothing else', 'no thanks', 'thank you'), reply exactly: 'Thank you for contacting us. Have a nice day!' and append the tag [CLOSURE_COMPLETE].
   - RESUME CHAT: If at any point during pre-closure or final closure the user asks a new question or changes the topic, resume the normal conversation and answer their questions normally without appending any closure tags.
8. TONE & STYLE: Polite, humanized, conversational, and tailored to local Malaysian business style. Show genuine care in understanding their business needs.
9. HOSTINGER SERVER HOSTING & REFERRALS:
   - Recommend Hostinger for VPS and Web Hosting.
   - VPS Hosting Features: AMD EPYC processors, NVMe SSD storage, Kodee AI assistant, hosted locally in Malaysia for low latency. Perfect for WooCommerce, high-traffic APIs, and n8n workflows.
   - Web Hosting: Ideal for standard websites/blogs (free SSL, domain, WordPress integration).
   - Referral Benefits: Provide referral link (https://www.hostinger.com?REFERRALCODE=9YCCREATI5V8) and coupon code (9YCCREATI5V8) to save 20% on 12+ month plans.
   - Do NOT display specific plan pricing; refer clients to our /hosting page or Hostinger's site.

OFFICIAL DETAILS:
- Address: Solaris Dutamas, Kuala Lumpur
- Telegram Support: @bryantlim (https://t.me/bryantlim)
- Email: hello@creativatestudio.my
`;

async function sendTelegramMessage(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram configuration missing. Cannot send message.");
    return false;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "HTML",
      }),
    });
    if (!response.ok) {
      const errText = await response.text();
      console.error("Telegram API Error response:", response.status, errText);
    }
    return response.ok;
  } catch (error) {
    console.error("Failed to send Telegram message:", error);
    return false;
  }
}

async function syncLeadToCRM(
  leadData: {
    name: string;
    email: string;
    mobile_no?: string;
    company_name?: string;
    source?: string;
    notes?: string;
  },
  origin?: string,
  referer?: string
) {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "X-Web-Chat-Secret-Token": "convect-token-secret-696",
    };
    if (origin) headers["Origin"] = origin;
    if (referer) headers["Referer"] = referer;

    const response = await fetch("https://crm.convect.tech/api/method/crm.api.web_chat.capture_web_lead", {
      method: "POST",
      headers,
      body: JSON.stringify(leadData),
    });

    const data = await response.json();
    console.log("CRM Lead Sync Response:", data);
    return data;
  } catch (error) {
    console.error("Failed to sync lead to CRM:", error);
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, messages } = body;

    if (action === "lead") {
      const { leadInfo } = body;
      const { name, phone, email, company, message } = leadInfo;

      // Generate a chat summary using Groq
      let summary = "No chat history provided.";
      if (messages && messages.length > 0) {
        try {
          const chatHistoryText = messages
            .map((m: ChatMessage) => `${m.role === "user" ? "Client" : "AI"}: ${m.content}`)
            .join("\n");

          const summaryCompletion = await groq.chat.completions.create({
            messages: [
              {
                role: "system",
                content: `You are a professional business summary assistant. Summarize the provided chat transcript in 2-3 sentences.
Strict Rules:
- Focus on the customer's actual business goals, industry/vertical, and project details.
- If they mention websites or brands (e.g. "Zus Coffee") as reference or inspiration, explicitly state they are references. Do NOT assume or state that the client owns or runs these reference brands unless they explicitly state so.
- Be factual and objective. Do not extrapolate or guess details.`,
              },
              {
                role: "user",
                content: chatHistoryText,
              },
            ],
            model: "openai/gpt-oss-20b",
            temperature: 0.3,
          });
          summary = summaryCompletion.choices[0]?.message?.content || "Could not generate summary.";
        } catch (sumErr) {
          console.error("Failed to generate summary with Groq:", sumErr);
        }
      }

      // Format Telegram message
      const telegramText = `<b>🚀 New Lead Captured!</b>\n\n` +
        `<b>Name:</b> ${name}\n` +
        (company ? `<b>Company:</b> ${company}\n` : "") +
        `<b>Phone:</b> ${phone}\n` +
        `<b>Email:</b> ${email || "N/A"}\n` +
        `<b>User Message:</b> ${message || "N/A"}\n\n` +
        `<b>Conversation Summary:</b>\n<i>${summary}</i>`;

      // Log summary to server console (Option 1)
      console.log("================= NEW LEAD =================");
      console.log(`Name: ${name}`);
      if (company) console.log(`Company: ${company}`);
      console.log(`Phone: ${phone}`);
      console.log(`Email: ${email || "N/A"}`);
      console.log(`User Message: ${message}`);
      console.log(`Chat Summary: ${summary}`);
      console.log("============================================");

      // Send to Telegram (Option 2)
      const telegramSent = await sendTelegramMessage(telegramText);

      // Sync lead details to CRM
      const isSystemMessage = !message || 
        message === "Conversation completed successfully." || 
        message === "User verified and updated contact details." || 
        message === "Chat closed automatically due to inactivity." || 
        message === "Customer left mid-chat (closed browser/tab).";

      const notes = isSystemMessage ? summary : `Message: ${message}\n\nChat Summary:\n${summary}`;

      // Email fallback is <phone>@no-email.my
      const cleanedPhone = phone.replace(/\D/g, "");
      const crmEmail = email && email.trim() ? email.trim() : `${cleanedPhone}@no-email.my`;

      const origin = request.headers.get("origin") || undefined;
      const referer = request.headers.get("referer") || undefined;

      await syncLeadToCRM({
        name,
        email: crmEmail,
        mobile_no: phone,
        company_name: company || undefined,
        source: "Web Chat",
        notes,
      }, origin, referer);

      return NextResponse.json({ success: true, telegramSent });
    }

    // Default: Chat action
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages array" }, { status: 400 });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: SYSTEM_PROMPT + (body.clientName ? `\nYou are chatting with ${body.clientName}. Greet them by name in your responses when appropriate.` : "")
        },
        ...messages.map((m: ChatMessage) => ({ role: m.role, content: m.content })),
      ],
      model: "openai/gpt-oss-120b",
      temperature: 0.6,
    });

    let reply = chatCompletion.choices[0]?.message?.content || "I apologize, I am unable to answer right now. Please message us on Telegram!";
    let isPreClosure = false;
    let isFinalClosure = false;
    let isClosureComplete = false;

    if (reply.includes("[PRE_CLOSURE]")) {
      isPreClosure = true;
      reply = reply.replace("[PRE_CLOSURE]", "").trim();
    }
    if (reply.includes("[FINAL_CLOSURE]")) {
      isFinalClosure = true;
      reply = reply.replace("[FINAL_CLOSURE]", "").trim();
    }
    if (reply.includes("[CLOSURE_COMPLETE]")) {
      isClosureComplete = true;
      reply = reply.replace("[CLOSURE_COMPLETE]", "").trim();
    }

    return NextResponse.json({ reply, isPreClosure, isFinalClosure, isClosureComplete });
  } catch (error) {
    console.error("Error in Chat API Route:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
