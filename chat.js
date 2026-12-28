// Chat window: streams answers from the AI endpoint (api/chat.mjs) and falls back
// to the built-in answers (generateBotReply in bot.js) when the AI is unavailable.

const CHAT_API = location.hostname.endsWith(".vercel.app")
    ? "/api/chat"
    : "https://t-tangail-info.vercel.app/api/chat";
const CHAT_MAX_CHARS = 1000;
const CHAT_HISTORY_LIMIT = 12;
const CHAT_TIMEOUT_MS = 60000;

let chatHistory = [];
let chatRequest = null;

function setupChatBot() {
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    if (!form || !input) return;
    input.maxLength = CHAT_MAX_CHARS;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim().slice(0, CHAT_MAX_CHARS);
        if (!text || chatRequest) return;
        input.value = "";
        appendUserMessage(text);
        askAssistant(text);
    });
}

async function askAssistant(question) {
    const request = new AbortController();
    const timer = setTimeout(() => request.abort("timeout"), CHAT_TIMEOUT_MS);
    chatRequest = request;
    setChatBusy(true);
    showTypingIndicator();

    let bubble = null;
    let answer = "";
    let sources = [];
    let errorCode = null;

    try {
        const response = await fetch(CHAT_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: [...chatHistory, { role: "user", content: question }] }),
            signal: request.signal
        });
        if (!response.ok) {
            errorCode = (await response.json().catch(() => ({}))).error || "ai_error";
        } else {
            await readChatEvents(response.body, (event) => {
                if (event.type === "status") {
                    setTypingText(currentLang === "en" ? "Searching the web..." : "ইন্টারনেটে খুঁজছি...");
                } else if (event.type === "text") {
                    answer += event.value;
                    if (!answer.trim()) return;
                    removeTypingIndicator();
                    bubble ??= createBotBubble();
                    updateBotBubble(bubble, answer);
                } else if (event.type === "sources") {
                    sources = event.value;
                } else if (event.type === "error") {
                    errorCode = event.value;
                }
            });
        }
    } catch (error) {
        errorCode = "network";
    } finally {
        clearTimeout(timer);
    }

    // The chat was cleared while the answer was arriving
    if (chatRequest !== request) return;
    chatRequest = null;
    setChatBusy(false);
    removeTypingIndicator();

    if (answer.trim()) {
        finishBotBubble(bubble, answer, sources, errorCode ? chatErrorText(errorCode, true) : "");
        rememberChat(question, answer);
        return;
    }
    if (errorCode === "refused" || errorCode === "too_many") {
        appendBotMessage(chatErrorText(errorCode));
        return;
    }
    console.warn("AI unavailable, using built-in answer:", errorCode);
    const reply = generateBotReply(question);
    appendBotMessage(reply, chatErrorText("offline"));
    rememberChat(question, reply);
}

async function readChatEvents(body, onEvent) {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (;;) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n");
        buffer = lines.pop();
        lines.filter(Boolean).forEach((line) => onEvent(JSON.parse(line)));
        if (done) return;
    }
}

function rememberChat(question, answer) {
    chatHistory.push({ role: "user", content: question }, { role: "assistant", content: answer });
    chatHistory = chatHistory.slice(-(CHAT_HISTORY_LIMIT - 2));
}

function resetChat() {
    const pending = chatRequest;
    chatRequest = null;
    chatHistory = [];
    generateBotReply.reset();
    if (pending) pending.abort();
    setChatBusy(false);
}

function chatErrorText(code, partial = false) {
    const isEn = currentLang === "en";
    if (partial) return isEn ? "The answer was cut off. Please ask again." : "উত্তরটি মাঝপথে থেমে গেছে। আবার প্রশ্ন করুন।";
    if (code === "refused") return isEn ? "I can't help with that question. Please ask something else." : "এই প্রশ্নের উত্তর দিতে পারছি না। অন্য কিছু জিজ্ঞেস করুন।";
    if (code === "too_many") return isEn ? "Too many questions in a short time. Please try again in a little while." : "অল্প সময়ে অনেক প্রশ্ন হয়ে গেছে। কিছুক্ষণ পর আবার চেষ্টা করুন।";
    return isEn ? "The AI is unavailable right now, so this answer comes from the site's saved information." : "AI এখন পাওয়া যাচ্ছে না, তাই সাইটের সংরক্ষিত তথ্য থেকে উত্তর দেওয়া হলো।";
}

function setChatBusy(busy) {
    const button = document.querySelector("#chat-form button[type=submit]");
    if (!button) return;
    button.disabled = busy;
    button.classList.toggle("opacity-50", busy);
}

function setTypingText(text) {
    const label = document.querySelector("#typing-indicator span:last-child");
    if (label) label.textContent = text;
}

// ---------- Message bubbles ----------
function createBotBubble() {
    const container = document.getElementById("chat-messages");
    const row = document.createElement("div");
    row.className = "flex items-start gap-3";
    row.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-sm shrink-0"><img src="images/logos/assistant.webp" alt="" width="32" height="32" decoding="async" class="w-full h-full rounded-full object-cover"></div>
        <div class="min-w-0 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-sm p-4 text-sm text-slate-800 dark:text-slate-100 shadow-sm max-w-[85%]">
            <div class="chat-text leading-relaxed space-y-2 break-words"></div>
        </div>`;
    container.appendChild(row);
    return row;
}

function updateBotBubble(row, text) {
    const container = document.getElementById("chat-messages");
    const nearEnd = container.scrollHeight - container.scrollTop - container.clientHeight < 120;
    row.querySelector(".chat-text").innerHTML = renderChatMarkdown(text);
    if (nearEnd) container.scrollTop = container.scrollHeight;
}

function finishBotBubble(row, text, sources = [], note = "") {
    const isEn = currentLang === "en";
    updateBotBubble(row, text);
    const box = row.lastElementChild;

    const links = sources.filter((source) => /^https?:\/\//i.test(source.url));
    if (links.length) {
        const list = document.createElement("div");
        list.className = "mt-3 pt-2 border-t border-slate-100 dark:border-slate-700/60 text-xs space-y-1";
        list.append(isEn ? "Sources:" : "তথ্যসূত্র:");
        links.forEach(({ url, title }) => {
            const link = document.createElement("a");
            link.href = url;
            link.textContent = title;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "block truncate text-emerald-700 dark:text-emerald-400 hover:underline";
            list.appendChild(link);
        });
        box.appendChild(list);
    }
    if (note) {
        const p = document.createElement("p");
        p.className = "mt-2 text-xs text-amber-700 dark:text-amber-400";
        p.textContent = note;
        box.appendChild(p);
    }

    const footer = document.createElement("div");
    footer.className = "mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400";
    footer.innerHTML = `<span>T-Tangail Info AI</span>
        <button type="button" class="hover:text-emerald-500 flex items-center gap-1 transition"><i data-lucide="copy" class="w-3 h-3"></i> ${isEn ? "Copy" : "কপি করুন"}</button>`;
    footer.querySelector("button").addEventListener("click", () => copyToClipboard(text));
    box.appendChild(footer);
    lucide.createIcons();

    const container = document.getElementById("chat-messages");
    container.scrollTop = Math.min(container.scrollHeight, container.scrollTop + footer.offsetHeight + 200);
}

function appendBotMessage(text, note = "") {
    if (!document.getElementById("chat-messages")) return;
    finishBotBubble(createBotBubble(), text, [], note);
}

// ---------- Small, safe Markdown renderer (everything is escaped first) ----------
function renderChatInline(text) {
    const links = [];
    const keep = (url, label) => {
        links.push(`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" class="text-emerald-700 dark:text-emerald-400 font-medium underline underline-offset-2">${escapeHTML(label)}</a>`);
        return `\u0000${links.length - 1}\u0000`;
    };
    const marked = text
        .replace(/\u0000/g, "")
        .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s()]*(?:\([^\s()]*\)[^\s()]*)*)\)/g, (_, label, url) => keep(url, label.replace(/\*\*/g, "")))
        .replace(/https?:\/\/[^\s<>()\u0000]+[^\s<>()\u0000.,;:!?'"।*]/g, (url) => keep(url, url));
    return escapeHTML(marked)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/`([^`]+)`/g, '<code class="px-1 rounded bg-slate-100 dark:bg-slate-700">$1</code>')
        .replace(/\u0000(\d+)\u0000/g, (_, index) => links[index]);
}

function renderChatMarkdown(text) {
    const html = [];
    let list = null;
    let paragraph = [];
    const flush = () => {
        if (paragraph.length) html.push(`<p>${paragraph.join("<br>")}</p>`);
        if (list) html.push(`<${list.tag} class="${list.tag === "ol" ? "list-decimal" : "list-disc"} pl-5 space-y-1"${list.start > 1 ? ` start="${list.start}"` : ""}>${list.items.map((item) => `<li>${item}</li>`).join("")}</${list.tag}>`);
        paragraph = [];
        list = null;
    };
    for (const raw of text.split("\n")) {
        const line = raw.trim();
        const bullet = line.match(/^[-*•]\s+(.*)$/);
        const number = line.match(/^(\d+)[.)]\s+(.*)$/);
        const heading = line.match(/^#{1,6}\s+(.*)$/);
        if (!line || /^-{3,}$/.test(line)) {
            flush();
        } else if (heading) {
            flush();
            html.push(`<p class="font-bold">${renderChatInline(heading[1].replace(/\*\*/g, ""))}</p>`);
        } else if (bullet || number) {
            const tag = bullet ? "ul" : "ol";
            if (list?.tag !== tag) {
                flush();
                list = { tag, start: number ? Number(number[1]) : 1, items: [] };
            }
            list.items.push(renderChatInline(bullet ? bullet[1] : number[2]));
        } else if (list && /^\s{2,}/.test(raw)) {
            list.items[list.items.length - 1] += `<br>${renderChatInline(line)}`;
        } else {
            if (list) flush();
            paragraph.push(renderChatInline(line));
        }
    }
    flush();
    return html.join("");
}
