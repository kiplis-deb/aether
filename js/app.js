/* ========================================
   Aether — Dashboard & AI Tools Logic
   ======================================== */

// ---- Config ----
const API_KEY = 'AQ.Ab8RN6LQMTEvUEU_GO6wwAvCovvSILgGfyw4DkkQ8Ki5GspxSw';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent';

let currentTool = 'chat';
let summarizeMode = 'concise';
let grammarMode = 'fix';
let history = JSON.parse(localStorage.getItem('nexus_history') || '[]');
let savedItems = JSON.parse(localStorage.getItem('nexus_saved') || '[]');
let chatHistory = []; // Multi-turn chat conversation

// ---- Auth Check ----
(function() {
    const session = JSON.parse(sessionStorage.getItem('nexus_session') || 'null');
    if (!session) {
        window.location.href = 'index.html';
        return;
    }

    document.addEventListener('DOMContentLoaded', () => {
        // Set user info
        document.getElementById('userName').textContent = session.name;
        document.getElementById('userEmail').textContent = session.email;

        const avatarText = session.name.split(' ').map(n => n[0]).join('').toUpperCase();
        document.getElementById('userAvatar').textContent = avatarText;

        // Set greeting
        updateGreeting();

        // Init char counters
        initCharCounters();

        // Load history
        renderHistory();
        renderSaved();

        // Load theme from device preference / storage
        if (typeof initTheme === 'function') {
            initTheme();
        }

        // Animate nav items on load
        animateNavItems();
    });
})();


// ---- Greeting ----
function updateGreeting() {
    const lang = (typeof getLang === 'function') ? getLang() : (localStorage.getItem('nexus_lang') || 'en');
    const hour = new Date().getHours();
    let greeting = 'Good evening';
    
    if (lang === 'id') {
        greeting = 'Selamat malam';
        if (hour < 11) greeting = 'Selamat pagi';
        else if (hour < 15) greeting = 'Selamat siang';
        else if (hour < 18) greeting = 'Selamat sore';
    } else {
        if (hour < 12) greeting = 'Good morning';
        else if (hour < 17) greeting = 'Good afternoon';
    }

    const sessionRaw = sessionStorage.getItem('nexus_session');
    const session = sessionRaw ? JSON.parse(sessionRaw) : { name: 'User' };
    const firstName = session.name ? session.name.split(' ')[0] : 'User';
    const greetingEl = document.getElementById('greetingText');
    if (greetingEl) {
        greetingEl.textContent = `${greeting}, ${firstName}`;
    }

    const dateEl = document.getElementById('dateText');
    if (dateEl) {
        const locale = lang === 'id' ? 'id-ID' : 'en-US';
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = new Date().toLocaleDateString(locale, options);
    }
}

// React to dynamic language switch
window.addEventListener('languageChanged', () => {
    updateGreeting();
});



// ---- Sidebar ----
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('mobile-open');
        overlay.classList.toggle('active');
    } else {
        sidebar.classList.toggle('collapsed');
        // Update main content margin
        const main = document.getElementById('mainContent');
        if (sidebar.classList.contains('collapsed')) {
            main.style.marginLeft = 'var(--sidebar-collapsed)';
        } else {
            main.style.marginLeft = 'var(--sidebar-width)';
        }
    }
}

function animateNavItems() {
    const items = document.querySelectorAll('.nav-item');
    items.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 60 * i);
    });
}


// ---- Tool Switching ----
const cyberTools = ['password', 'phishing', 'threat', 'encrypt', 'loganalyzer', 'secadvisor'];

function switchTool(tool, element) {
    // Close mobile sidebar
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('mobile-open');
        document.getElementById('sidebarOverlay').classList.remove('active');
    }

    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    if (element) element.classList.add('active');

    // Switch panel
    document.querySelectorAll('.tool-panel').forEach(panel => panel.classList.remove('active'));
    const panel = document.getElementById(`panel-${tool}`);
    if (panel) {
        panel.classList.add('active');
        panel.style.animation = 'none';
        panel.offsetHeight;
        panel.style.animation = '';
    }

    // Toggle cyber theme based on category
    const isCyber = cyberTools.includes(tool);
    document.documentElement.setAttribute('data-cyber', isCyber ? 'true' : 'false');

    currentTool = tool;
}


// ---- Search Tools ----
function searchTools(query) {
    query = query.toLowerCase();
    const items = document.querySelectorAll('.nav-item[data-tool]');
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'flex' : 'none';
    });
}


// ---- Theme Toggle ----
function toggleTheme() {
    if (typeof toggleThemeGlobal === 'function') {
        toggleThemeGlobal();
    }
}


// ---- User Menu ----
function toggleUserMenu() {
    document.getElementById('userMenu').classList.toggle('active');
}

// Close user menu on outside click
document.addEventListener('click', (e) => {
    const menu = document.getElementById('userMenu');
    const card = document.getElementById('userCard');
    if (menu && card && !card.contains(e.target)) {
        menu.classList.remove('active');
    }
});


// ---- Modals ----
function showSettings() {
    document.getElementById('settingsModal').classList.add('active');
    document.getElementById('userMenu').classList.remove('active');
}

function showNotifications() {
    showToast('No new notifications', 'info');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
    }
});


// ---- Logout ----
function handleLogout() {
    sessionStorage.removeItem('nexus_session');
    window.location.href = 'index.html';
}


// ---- Set Prompt ----
function setPrompt(tool, text) {
    const input = document.getElementById(`${tool}Input`);
    if (input) {
        input.value = text + ' ';
        input.focus();
        updateCharCount(tool);
    }
}


// ---- Modes ----
function setSummarizeMode(mode, btn) {
    summarizeMode = mode;
    const parent = btn.closest('.quick-actions');
    parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
}

function setGrammarMode(mode, btn) {
    grammarMode = mode;
    const parent = btn.closest('.quick-actions');
    parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
}


// ---- Char Counters ----
function initCharCounters() {
    const tools = ['writer', 'summarizer', 'translator', 'planner', 'code', 'email', 'grammar', 'brainstorm',
                    'password', 'phishing', 'threat', 'encrypt', 'loganalyzer', 'secadvisor'];
    tools.forEach(tool => {
        const input = document.getElementById(`${tool}Input`);
        if (input) {
            input.addEventListener('input', () => updateCharCount(tool));

            // Enter to send, Shift+Enter for new line
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    runTool(tool);
                }
            });
        }
    });
}

function updateCharCount(tool) {
    const input = document.getElementById(`${tool}Input`);
    const counter = document.getElementById(`${tool}Count`);
    if (input && counter) {
        counter.textContent = input.value.length;
    }
}


// ---- Language Swap ----
function swapLanguages() {
    const source = document.getElementById('sourceLang');
    const target = document.getElementById('targetLang');
    if (source.value !== 'auto') {
        const temp = source.value;
        source.value = target.value;
        target.value = temp;
    }
}


// ---- AI Tool Runner ----
async function runTool(tool) {
    const input = document.getElementById(`${tool}Input`);
    const outputArea = document.getElementById(`${tool}Output`);
    const userText = input.value.trim();

    if (!userText) {
        showToast('Please enter some text first', 'error');
        return;
    }

    // Build prompt based on tool
    let prompt = '';
    switch (tool) {
        case 'writer':
            prompt = `You are a professional content writer. ${userText}\n\nProvide well-structured, engaging content. Use markdown formatting where appropriate.`;
            break;
        case 'summarizer':
            const summaryStyle = {
                concise: 'Provide a brief, concise summary in 2-3 sentences.',
                detailed: 'Provide a detailed, comprehensive summary covering all key points.',
                bullets: 'Summarize the key points as a bulleted list.'
            };
            prompt = `Summarize the following text. ${summaryStyle[summarizeMode]}\n\nText:\n${userText}`;
            break;
        case 'translator':
            const sourceLang = document.getElementById('sourceLang').value;
            const targetLang = document.getElementById('targetLang').value;
            const fromLang = sourceLang === 'auto' ? 'the original language' : sourceLang;
            prompt = `Translate the following text from ${fromLang} to ${targetLang}. Only output the translation, nothing else.\n\nText:\n${userText}`;
            break;
        case 'planner':
            prompt = `You are a professional productivity planner. Create a detailed, structured plan based on the following request. Include time estimates, priorities, and actionable steps. Use markdown formatting with headers, checkboxes, and bullet points.\n\nRequest:\n${userText}`;
            break;
        case 'code':
            prompt = `You are an expert programmer. ${userText}\n\nProvide clean, well-commented code with explanations. Use markdown code blocks with language syntax highlighting.`;
            break;
        case 'email':
            prompt = `You are an expert email writer. ${userText}\n\nWrite a professional, well-structured email. Include a clear subject line, proper greeting, body, and sign-off.`;
            break;
        case 'grammar':
            const grammarInstructions = {
                fix: 'Fix all grammar, spelling, and punctuation errors. Preserve the original tone and meaning. Show the corrected version only.',
                improve: 'Fix grammar errors AND improve the writing style, clarity, and flow. Show the improved version with a brief note about what was changed.',
                formal: 'Rewrite the text in a formal, professional tone while fixing any errors.'
            };
            prompt = `${grammarInstructions[grammarMode]}\n\nText:\n${userText}`;
            break;
        case 'brainstorm':
            prompt = `You are a creative strategist. ${userText}\n\nGenerate 8-10 creative, diverse ideas. For each idea, provide a brief title and 1-2 sentence description. Use numbered list format with bold titles.`;
            break;

        // ---- Cybersecurity Tools ----
        case 'password':
            prompt = `You are an expert cybersecurity analyst specializing in password security. ${userText}\n\nProvide a detailed analysis including: strength rating (Weak/Fair/Strong/Very Strong), entropy estimation, crack time estimates, specific vulnerabilities found, and actionable improvement suggestions. If asked to generate passwords, create truly random, high-entropy passwords using uppercase, lowercase, digits, and symbols. Use markdown formatting.`;
            break;
        case 'phishing':
            prompt = `You are a cybersecurity expert specializing in phishing detection and social engineering. Analyze the following for phishing indicators:\n\n${userText}\n\nProvide: 1) Risk Level (Safe/Suspicious/Likely Phishing/Confirmed Phishing), 2) Red flags found (urgency, suspicious links, spoofed sender, grammar issues, etc.), 3) Technical indicators, 4) Recommended action. Use markdown formatting with clear headers.`;
            break;
        case 'threat':
            prompt = `You are a threat intelligence analyst. ${userText}\n\nProvide detailed, actionable threat intelligence. Include: threat description, attack vectors, affected systems, severity rating (Critical/High/Medium/Low), indicators of compromise (IOCs), and recommended mitigations. Use markdown formatting with clear sections.`;
            break;
        case 'encrypt':
            prompt = `You are a cryptography expert. ${userText}\n\nProvide accurate results with clear explanations. If performing encoding/hashing, show the exact output. If explaining concepts, include how it works, security level, common use cases, and code examples where helpful. Use markdown formatting.`;
            break;
        case 'loganalyzer':
            prompt = `You are a senior security operations center (SOC) analyst. Analyze the following logs for security anomalies, suspicious patterns, and potential threats:\n\n${userText}\n\nProvide: 1) Summary of findings, 2) Suspicious entries highlighted with explanations, 3) Severity assessment, 4) Recommended response actions, 5) IOCs extracted. Use markdown formatting with clear sections.`;
            break;
        case 'secadvisor':
            prompt = `You are a senior cybersecurity consultant. ${userText}\n\nProvide comprehensive, actionable security advice. Include specific steps, tool recommendations, configuration examples, and best practices. Prioritize recommendations by impact. Use markdown formatting with checklists where appropriate.`;
            break;
    }

    // Show loading
    outputArea.innerHTML = `
        <div class="loading-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    try {
        const response = await callGemini(prompt);
        displayOutput(tool, outputArea, response, userText);

        // Save to history
        addToHistory(tool, userText, response);
    } catch (error) {
        outputArea.innerHTML = `
            <div class="output-content">
                <div class="output-text" style="color: #ef4444;">
                    <i class='bx bx-error-circle'></i> Error: ${error.message}
                    <br><br>Please check your API key and try again.
                </div>
            </div>
        `;
        showToast('Failed to get AI response', 'error');
    }
}


// ---- Gemini API Call ----
async function callGemini(prompt) {
    const model = document.getElementById('modelSelect')?.value || 'gemini-3.6-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                temperature: 0.7,
                topP: 0.95,
                topK: 40,
                maxOutputTokens: 4096,
            }
        })
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API returned ${response.status}`);
    }

    const data = await response.json();

    if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
        throw new Error('No response generated');
    }

    return data.candidates[0].content.parts[0].text;
}


// ---- Display Output ----
function displayOutput(tool, container, text, originalInput) {
    const formattedText = formatMarkdown(text);

    container.innerHTML = `
        <div class="output-content">
            <div class="output-toolbar">
                <button onclick="copyOutput(this)" title="Copy">
                    <i class='bx bx-copy'></i> Copy
                </button>
                <button onclick="saveOutput('${tool}', this)" title="Save">
                    <i class='bx bx-bookmark'></i> Save
                </button>
                <button onclick="regenerate('${tool}')" title="Regenerate">
                    <i class='bx bx-refresh'></i> Redo
                </button>
            </div>
            <div class="output-text">${formattedText}</div>
        </div>
    `;

    // Store the raw text for copy
    container.dataset.rawText = text;
    container.dataset.input = originalInput;

    // Animate text appearing
    const outputText = container.querySelector('.output-text');
    outputText.style.opacity = '0';
    outputText.style.transform = 'translateY(10px)';
    requestAnimationFrame(() => {
        outputText.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        outputText.style.opacity = '1';
        outputText.style.transform = 'translateY(0)';
    });
}


// ---- Format Markdown ----
function formatMarkdown(text) {
    // Escape HTML
    let html = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    // Code blocks
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
        return `<pre><code class="language-${lang || ''}">${code.trim()}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    // Headers
    html = html.replace(/^### (.+)$/gm, '<h4 style="margin: 16px 0 8px; font-size: 15px;">$1</h4>');
    html = html.replace(/^## (.+)$/gm, '<h3 style="margin: 20px 0 10px; font-size: 17px;">$1</h3>');
    html = html.replace(/^# (.+)$/gm, '<h2 style="margin: 24px 0 12px; font-size: 19px;">$1</h2>');

    // Unordered lists
    html = html.replace(/^[\-\*] (.+)$/gm, '<li style="margin-left: 20px; margin-bottom: 4px;">$1</li>');

    // Ordered lists
    html = html.replace(/^\d+\. (.+)$/gm, '<li style="margin-left: 20px; margin-bottom: 4px; list-style-type: decimal;">$1</li>');

    // Checkboxes
    html = html.replace(/\[ \]/g, '☐');
    html = html.replace(/\[x\]/gi, '☑');

    // Line breaks
    html = html.replace(/\n\n/g, '<br><br>');
    html = html.replace(/\n/g, '<br>');

    return html;
}


// ---- Copy Output ----
function copyOutput(btn) {
    const outputArea = btn.closest('.tool-output-area');
    const rawText = outputArea?.dataset.rawText;
    if (!rawText) return;

    navigator.clipboard.writeText(rawText).then(() => {
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="bx bx-check"></i> Copied!';
        btn.style.background = 'var(--accent)';
        btn.style.color = 'var(--text-inverse)';
        btn.style.borderColor = 'var(--accent)';

        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.color = '';
            btn.style.borderColor = '';
        }, 2000);
    }).catch(() => {
        showToast('Failed to copy', 'error');
    });
}


// ---- Save Output ----
function saveOutput(tool, btn) {
    const outputArea = document.getElementById(`${tool}Output`);
    const rawText = outputArea?.dataset.rawText;
    const input = outputArea?.dataset.input;
    if (!rawText) return;

    const item = {
        id: Date.now(),
        tool: tool,
        input: input,
        output: rawText,
        timestamp: new Date().toISOString()
    };

    savedItems.unshift(item);
    localStorage.setItem('nexus_saved', JSON.stringify(savedItems));

    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="bx bx-bookmark-alt"></i> Saved!';
    btn.style.background = 'var(--accent)';
    btn.style.color = 'var(--text-inverse)';
    btn.style.borderColor = 'var(--accent)';

    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.style.color = '';
        btn.style.borderColor = '';
    }, 2000);

    renderSaved();
    showToast('Output saved!', 'success');
}


// ---- Regenerate ----
function regenerate(tool) {
    runTool(tool);
}


// ---- History ----
function addToHistory(tool, input, output) {
    const item = {
        id: Date.now(),
        tool: tool,
        input: input,
        output: output,
        timestamp: new Date().toISOString()
    };

    history.unshift(item);
    if (history.length > 50) history = history.slice(0, 50);
    localStorage.setItem('nexus_history', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const container = document.getElementById('historyList');
    if (!container) return;

    if (history.length === 0) {
        container.innerHTML = `
            <div class="output-placeholder">
                <i class='bx bx-history bx-tada'></i>
                <p>No history yet. Start using tools!</p>
            </div>
        `;
        return;
    }

    const toolIcons = {
        writer: 'bx-edit',
        summarizer: 'bx-file-blank',
        translator: 'bx-globe',
        planner: 'bx-calendar-check',
        code: 'bx-code-alt',
        email: 'bx-envelope',
        grammar: 'bx-check-shield',
        brainstorm: 'bx-bulb',
        password: 'bx-lock-open-alt',
        phishing: 'bx-error-alt',
        threat: 'bx-shield-x',
        encrypt: 'bx-key',
        loganalyzer: 'bx-terminal',
        secadvisor: 'bx-shield-quarter'
    };

    const toolNames = {
        writer: 'Writer',
        summarizer: 'Summarizer',
        translator: 'Translator',
        planner: 'Planner',
        code: 'Code',
        email: 'Email',
        grammar: 'Grammar',
        brainstorm: 'Brainstorm',
        password: 'Password',
        phishing: 'Phishing',
        threat: 'Threat',
        encrypt: 'Encrypt',
        loganalyzer: 'Logs',
        secadvisor: 'Security'
    };

    container.innerHTML = history.slice(0, 20).map((item, i) => `
        <div class="history-item" style="animation-delay: ${i * 0.05}s" onclick="loadHistoryItem(${item.id})">
            <div class="history-item-icon">
                <i class='bx ${toolIcons[item.tool] || 'bx-command'}'></i>
            </div>
            <div class="history-item-content">
                <div class="history-item-title">
                    ${escapeHtml(item.input.slice(0, 60))}
                    <span class="badge">${toolNames[item.tool] || item.tool}</span>
                </div>
                <div class="history-item-preview">${escapeHtml(item.output.slice(0, 100))}</div>
                <div class="history-item-time">${formatTime(item.timestamp)}</div>
            </div>
            <div class="history-item-actions">
                <button class="btn-icon" onclick="event.stopPropagation(); deleteHistoryItem(${item.id})" title="Delete">
                    <i class='bx bx-trash' style="font-size:16px;"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function loadHistoryItem(id) {
    const item = history.find(h => h.id === id);
    if (!item) return;

    switchTool(item.tool, document.querySelector(`[data-tool="${item.tool}"]`));

    setTimeout(() => {
        const input = document.getElementById(`${item.tool}Input`);
        const outputArea = document.getElementById(`${item.tool}Output`);
        if (input) {
            input.value = item.input;
            updateCharCount(item.tool);
        }
        if (outputArea) {
            displayOutput(item.tool, outputArea, item.output, item.input);
        }
    }, 100);
}

function deleteHistoryItem(id) {
    history = history.filter(h => h.id !== id);
    localStorage.setItem('nexus_history', JSON.stringify(history));
    renderHistory();
    showToast('Item deleted', 'info');
}

function clearHistory() {
    history = [];
    localStorage.setItem('nexus_history', '[]');
    renderHistory();
    showToast('History cleared', 'info');
}


// ---- Saved Items ----
function renderSaved() {
    const container = document.getElementById('savedList');
    if (!container) return;

    if (savedItems.length === 0) {
        container.innerHTML = `
            <div class="output-placeholder">
                <i class='bx bx-bookmark bx-tada'></i>
                <p>No saved items yet. Bookmark outputs to save them!</p>
            </div>
        `;
        return;
    }

    const toolIcons = {
        writer: 'bx-edit',
        summarizer: 'bx-file-blank',
        translator: 'bx-globe',
        planner: 'bx-calendar-check',
        code: 'bx-code-alt',
        email: 'bx-envelope',
        grammar: 'bx-check-shield',
        brainstorm: 'bx-bulb',
        password: 'bx-lock-open-alt',
        phishing: 'bx-error-alt',
        threat: 'bx-shield-x',
        encrypt: 'bx-key',
        loganalyzer: 'bx-terminal',
        secadvisor: 'bx-shield-quarter'
    };

    const toolNames = {
        writer: 'Writer',
        summarizer: 'Summarizer',
        translator: 'Translator',
        planner: 'Planner',
        code: 'Code',
        email: 'Email',
        grammar: 'Grammar',
        brainstorm: 'Brainstorm',
        password: 'Password',
        phishing: 'Phishing',
        threat: 'Threat',
        encrypt: 'Encrypt',
        loganalyzer: 'Logs',
        secadvisor: 'Security'
    };

    container.innerHTML = savedItems.map((item, i) => `
        <div class="history-item" style="animation-delay: ${i * 0.05}s" onclick="loadHistoryItem(${item.id})">
            <div class="history-item-icon">
                <i class='bx ${toolIcons[item.tool] || 'bx-bot'}'></i>
            </div>
            <div class="history-item-content">
                <div class="history-item-title">
                    ${escapeHtml(item.input.slice(0, 60))}
                    <span class="badge">${toolNames[item.tool] || item.tool}</span>
                </div>
                <div class="history-item-preview">${escapeHtml(item.output.slice(0, 100))}</div>
                <div class="history-item-time">${formatTime(item.timestamp)}</div>
            </div>
            <div class="history-item-actions">
                <button class="btn-icon" onclick="event.stopPropagation(); deleteSavedItem(${item.id})" title="Delete">
                    <i class='bx bx-trash' style="font-size:16px;"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function deleteSavedItem(id) {
    savedItems = savedItems.filter(s => s.id !== id);
    localStorage.setItem('nexus_saved', JSON.stringify(savedItems));
    renderSaved();
    showToast('Saved item removed', 'info');
}


// ---- Toast ----
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const icons = {
        success: 'bx-check-circle',
        error: 'bx-error-circle',
        info: 'bx-info-circle'
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class='bx ${icons[type]} toast-icon'></i>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class='bx bx-x'></i>
        </button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}


// ---- Utilities ----
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
}


// ---- Keyboard Shortcuts ----
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const search = document.getElementById('searchInput');
        if (search) search.focus();
    }

    // Escape to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
        document.getElementById('userMenu')?.classList.remove('active');
    }
});


// ========================================
//  CHATBOT — Multi-turn Conversational AI
// ========================================

// Send chat from suggestion button
function sendChatSuggestion(text) {
    document.getElementById('chatInput').value = text;
    sendChatMessage();
}

// Auto-resize textarea
function autoResizeChatInput(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// Send message
async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    const messagesEl = document.getElementById('chatMessages');
    const sendBtn = document.getElementById('chatSendBtn');

    // Remove welcome screen
    const welcome = messagesEl.querySelector('.chat-welcome');
    if (welcome) welcome.remove();

    // Add user message
    appendChatMsg('user', text);
    chatHistory.push({ role: 'user', parts: [{ text }] });

    // Clear input
    input.value = '';
    input.style.height = 'auto';
    sendBtn.classList.add('sending');

    // Add typing indicator
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-msg chat-msg-ai';
    typingEl.id = 'chatTyping';
    typingEl.innerHTML = `
        <div class="chat-avatar"><i class='bx bx-bot'></i></div>
        <div class="chat-bubble">
            <div class="chat-typing-dots"><span></span><span></span><span></span></div>
        </div>
    `;
    messagesEl.appendChild(typingEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    try {
        const model = document.getElementById('modelSelect')?.value || 'gemini-3.6-flash';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;

        // Build multi-turn contents with system instruction
        const contents = [
            {
                role: 'user',
                parts: [{ text: 'You are Aether, a versatile and helpful AI assistant. You can help with coding, writing, research, math, planning, creative work, and general knowledge. Be conversational, friendly, and thorough. Use markdown formatting for code blocks, bold text, and lists when helpful. Always be accurate and admit if you\'re unsure about something.' }]
            },
            {
                role: 'model',
                parts: [{ text: 'Understood! I\'m Aether, ready to help with anything you need. What can I assist you with today?' }]
            },
            ...chatHistory
        ];

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents })
        });

        const data = await response.json();

        // Remove typing indicator
        document.getElementById('chatTyping')?.remove();

        if (data.error) {
            appendChatMsg('ai', `<i class='bx bx-error-circle'></i> Error: ${data.error.message}`);
        } else {
            const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I couldn\'t generate a response.';
            chatHistory.push({ role: 'model', parts: [{ text: aiText }] });
            appendChatMsg('ai', formatMarkdown(aiText));
        }
    } catch (err) {
        document.getElementById('chatTyping')?.remove();
        appendChatMsg('ai', `<i class='bx bx-wifi-off'></i> Network error. Please check your connection and try again.`);
    }

    sendBtn.classList.remove('sending');
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Append a chat message bubble
function appendChatMsg(role, html) {
    const messagesEl = document.getElementById('chatMessages');
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg chat-msg-${role === 'user' ? 'user' : 'ai'}`;
    msgDiv.innerHTML = `
        <div class="chat-avatar">
            <i class='bx ${role === 'user' ? 'bx-user' : 'bx-bot'}'></i>
        </div>
        <div>
            <div class="chat-bubble">${html}</div>
            <div class="chat-msg-time">${timeStr}</div>
        </div>
    `;
    messagesEl.appendChild(msgDiv);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Clear chat
function clearChat() {
    chatHistory = [];
    const messagesEl = document.getElementById('chatMessages');
    messagesEl.innerHTML = buildWelcomeHTML();
}

// Chat Enter key handler + initial setup
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendChatMessage();
            }
        });
    }

    // Randomize initial suggestions on load
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages && chatMessages.querySelector('.chat-welcome')) {
        chatMessages.innerHTML = buildWelcomeHTML();
    }

    initChatParticles();
});

function initChatParticles() {{
    const canvas = document.getElementById('chatParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w, h, particles;

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        w = canvas.width = rect.width;
        h = canvas.height = rect.height;
            particles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                r: Math.random() * 1.5 + 0.5
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const dotColor = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)';
        const lineBase = isDark ? 'rgba(255,255,255,' : 'rgba(0,0,0,';

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = w;
            if (p.x > w) p.x = 0;
            if (p.y < 0) p.y = h;
            if (p.y > h) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = dotColor;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x, dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = lineBase + ((1 - dist / 120) * 0.08) + ')';
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => { resize(); });
    resize();
    createParticles();
    draw();
}
