const COMMANDS = [
    "clear",
    "whoami",
    "cat experience.txt",
    "skillfetch",
    "history | grep achievements",
    "pacman -Qi Raj | grep \"Contacts\"",
    "uname -a",
    "neofetch",
    "fastfetch",
    "fetch",
    "ls -la ./projects"
];

// Content Maps
const PROJECT_CONTENT = {
    "predictive_maintenance": `<h3>Smart Predictive Maintenance System using Edge AI</h3>
        <p class="tech">[ C++, Python, ESP32, MPU6500 ]</p>
        <ul>
            <li>Engineered a self-contained embedded PdM node using an ESP32-S3 for localized processing.</li>
            <li>Built a DSP pipeline (High-Pass filtering & FFT) to extract 108 frequency-domain features.</li>
            <li>Deployed a "Dual-Brain" ML architecture (int8 Neural Network + K-Means detector) achieving 1ms inference times using 1.5 KB RAM.</li>
        </ul>
        <div class="placeholder-img">[ Placeholder: ESP32 Hardware Setup ]</div>`,
    "eda_linux": `<h3>Electronic Design Automation (EDA) on Linux</h3>
        <p class="tech">[ KiCad, Ngspice ]</p>
        <ul>
            <li>Designed and simulated Colpitts and Hartley oscillators using an open-source toolchain.</li>
            <li>Validated simulation models against a physical hardware prototype measuring 48.3 kHz oscillation.</li>
        </ul>`,
    "robot_alarm": `<h3>Autonomous Line-Following Robot & Alarm System</h3>
        <p class="tech">[ Arduino, C++ ]</p>
        <ul>
            <li>Designed an autonomous path-tracking robot using IR sensors and real-time motor control logic.</li>
        </ul>`
};

document.addEventListener("DOMContentLoaded", () => {
    const terminalOutput = document.getElementById("terminal-output");
    const inputLine = document.getElementById("input-line");
    const inputField = document.getElementById("terminal-input");
    const ghostField = document.getElementById("autocomplete-ghost");
    const promptSymElement = document.getElementById("active-prompt-sym");

    let promptSymbol = "$ "; // Default
    let sessionHistory = [];
    let isSudoMode = false;

    // Fetch the correct OS prompt symbol handled by common.js if available
    setTimeout(() => {
        const hiddenPrompt = document.getElementById("prompt");
        if (hiddenPrompt && hiddenPrompt.innerHTML) {
            promptSymbol = hiddenPrompt.innerHTML;
        } else {
            // Fallback logic
            let OSName = "Unknown OS";
            if (navigator.userAgent.indexOf("Win") != -1) OSName = "Win";
            if (navigator.userAgent.indexOf("Mac") != -1) OSName = "Mac";
            if (navigator.userAgent.indexOf("Linux") != -1) OSName = "Linux";
            if (OSName === "Win") promptSymbol = "> ";
            else if (OSName === "Mac" || OSName === "Linux") promptSymbol = "$ ";
            else promptSymbol = "~ ";
        }
        promptSymElement.innerHTML = promptSymbol;
    }, 50);

    // Startup Sequence
    setTimeout(() => {
        const banner = `
  _    _ ______ _      _      ____        __          __  ____  _____  _      _____  
 | |  | |  ____| |    | |    / __ \\       \\ \\        / / / __ \\|  __ \\| |    |  __ \\ 
 | |__| | |__  | |    | |   | |  | |       \\ \\  /\\  / / | |  | | |__) | |    | |  | |
 |  __  |  __| | |    | |   | |  | |        \\ \\/  \\/ /  | |  | |  _  /| |    | |  | |
 | |  | | |____| |____| |___| |__| |         \\  /\\  /   | |__| | | \\ \\| |____| |__| |
 |_|  |_|______|______|______\\____/           \\/  \\/     \\____/|_|  \\_\\______|_____/ 
                                                                                     `;

        printHTML(`<div class="ascii-art">${banner}</div><p>this is Raj</p>`);
        printHTML(`<p>Try running some of these commands: <br/>
            <span class="clickable-cmd" onclick="window.runCommand('whoami')">whoami</span>, 
            <span class="clickable-cmd" onclick="window.runCommand('ls -la ./projects')">ls -la ./projects</span>, 
            <span class="clickable-cmd" onclick="window.runCommand('neofetch')">neofetch</span>
        </p>`);
        inputLine.style.display = "flex";
        inputField.focus();
    }, 5000); // 2s delay + 3s animation

    // Autocomplete Logic
    inputField.addEventListener("input", () => {
        if (isSudoMode) return;
        const val = inputField.value;
        if (val.length === 0) {
            ghostField.textContent = "";
            return;
        }
        const match = COMMANDS.find(cmd => cmd.startsWith(val));
        if (match) {
            ghostField.textContent = match;
        } else {
            ghostField.textContent = "";
        }
    });

    inputField.addEventListener("keydown", (e) => {
        if (isSudoMode) {
            if (e.key === "Enter") {
                e.preventDefault();
                printHTML(`<p class="error-msg">su: Authentication failure</p>`);
                isSudoMode = false;
                inputField.type = "text";
                promptSymElement.innerHTML = promptSymbol;
                inputField.value = "";
                return;
            }
            return;
        }

        if (e.key === "Enter") {
            e.preventDefault();
            const cmd = inputField.value.trim();
            handleCommand(cmd);
        } else if (e.key === "Tab" || e.key === "ArrowRight") {
            const ghost = ghostField.textContent;
            if (ghost && ghost.startsWith(inputField.value) && inputField.value.length > 0) {
                e.preventDefault();
                inputField.value = ghost;
                ghostField.textContent = "";
            } else if ((e.key === "Tab" || e.key === " ") && inputField.value.trim() === "") {
                e.preventDefault();
                const unrun = COMMANDS.filter(c => !sessionHistory.includes(c));
                if (unrun.length > 0) {
                    appendPrompt(inputField.value);
                    printHTML(`<p>${unrun.join('  ')}</p>`);
                }
            }
        }
    });

    // Command Execution Engine
    window.runCommand = (cmd) => {
        handleCommand(cmd);
    };

    function handleCommand(cmd) {
        if (cmd === "") {
            appendPrompt("");
            return;
        }

        appendPrompt(cmd);
        inputField.value = "";
        ghostField.textContent = "";
        if (!sessionHistory.includes(cmd) && COMMANDS.includes(cmd)) {
            sessionHistory.push(cmd);
        }

        if (cmd === "su" || cmd === "sudo") {
            isSudoMode = true;
            inputField.type = "password";
            promptSymElement.innerHTML = "Password: ";
            return;
        }

        switch (cmd) {
            case "clear":
                terminalOutput.innerHTML = "";
                break;
            case "whoami":
                printHTML(`<h1>Rajneesh Kumar</h1>
					<p class="bio">Electronics and Communication Engineering Undergrad at USICT (Batch 2028). Focused on Embedded Systems, Edge AI, and Linux Systems.</p>`);
                break;
            case "cat experience.txt":
                printHTML(`<div class="card">
						<h3>CPS Lab, IIC DU South Campus</h3>
						<p class="subtitle">Research Intern | Jun 2026 - Present</p>
						<p>Focus: Investigating periodic federated weight-averaging (FedAvg-style) across digital twin instances to improve sim-to-sim transfer robustness for robotic manipulation tasks.</p>
					</div>`);
                break;
            case "skillfetch":
                printHTML(`<ul class="skills-list">
						<li><strong>Languages:</strong> Python (Pandas, NumPy, Matplotlib), C, C++, SQL, Bash Scripting</li>
						<li><strong>Systems & Linux:</strong> Arch Linux, Kernel Troubleshooting, Bootloader Management (GRUB/Systemd-boot), Driver Debugging</li>
						<li><strong>Hardware & Embedded:</strong> ESP32, STM32, Arduino, TinyML, I2C/SPI Protocols, Robotics</li>
						<li><strong>Developer Tools:</strong> Git/GitHub, Wireshark, KiCad, Ngspice, MATLAB/Octave, Neovim</li>
					</ul>`);
                break;
            case "history | grep achievements":
                printHTML(`<ul class="achievements-list">
						<li><strong>Smart India Hackathon (SIH) 2025:</strong> Internal round qualifier with team "The Junction Crew".</li>
						<li><strong>3rd Place, "The Imitation Game" (Cryptography):</strong> Deciphered cryptographic puzzles in a field of 50+ teams (ACM Student Chapter, USICT).</li>
						<li><strong>Gold Medal:</strong> University-wide sports event (Men's Yoga).</li>
					</ul>`);
                break;
            case "pacman -Qi Raj | grep \"Contacts\"":
                printHTML(`<div class="card">
                        <p><strong>GitHub:</strong> <a href="https://github.com/Rajneesh315" target="_blank">github.com/Rajneesh315</a></p>
                        <p><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/god-of-night" target="_blank">linkedin.com/in/god-of-night</a></p>
                        <p><strong>Codeforces:</strong> <a href="https://codeforces.com/profile/god_of_night" target="_blank">codeforces.com/profile/god_of_night</a></p>
                        <p><strong>Email:</strong> <a href="mailto:rajneesh315@example.com">rajneesh315@example.com</a></p>
                    </div>`);
                break;
            case "uname -a":
                printHTML(`<p>Linux portfolio 6.9.1-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux | Rajneesh Kumar | ECE Undergrad</p>`);
                break;
            case "neofetch":
            case "fastfetch":
            case "fetch":
                printHTML(`<div class="neofetch-container">
                    <div class="neofetch-ascii">
       /\\
      /  \\
     /____\\
    /      \\
   /        \\
  /__________\\
                    </div>
                    <div class="neofetch-info">
                        <div class="neofetch-row"><span class="neofetch-key">User</span><span class="neofetch-val">Rajneesh Kumar</span></div>
                        <div class="neofetch-row"><span class="neofetch-key">Role</span><span class="neofetch-val">ECE Undergrad @ USICT</span></div>
                        <div class="neofetch-row"><span class="neofetch-key">Interests</span><span class="neofetch-val">Embedded, Edge AI, Linux</span></div>
                        <div class="neofetch-row"><span class="neofetch-key">Uptime</span><span class="neofetch-val">Since 2005</span></div>
                    </div>
                </div>`);
                break;
            case "ls -la ./projects":
                printHTML(`<div class="exa-table">
                    <div class="exa-row">
                        <span class="exa-cell exa-permissions">drwxr-xr-x</span>
                        <span class="exa-cell exa-date">2026-07-20</span>
                        <span class="exa-cell exa-title" onclick="window.runCommand('cat predictive_maintenance')">predictive_maintenance</span>
                        <span class="exa-cell tech-stack">[C++, ESP32, ML]</span>
                    </div>
                    <div class="exa-row">
                        <span class="exa-cell exa-permissions">drwxr-xr-x</span>
                        <span class="exa-cell exa-date">2026-06-15</span>
                        <span class="exa-cell exa-title" onclick="window.runCommand('cat eda_linux')">eda_linux</span>
                        <span class="exa-cell tech-stack">[KiCad, Ngspice]</span>
                    </div>
                    <div class="exa-row">
                        <span class="exa-cell exa-permissions">drwxr-xr-x</span>
                        <span class="exa-cell exa-date">2025-11-10</span>
                        <span class="exa-cell exa-title" onclick="window.runCommand('cat robot_alarm')">robot_alarm</span>
                        <span class="exa-cell tech-stack">[Arduino, C++]</span>
                    </div>
                </div>`);
                break;
            default:
                if (cmd.startsWith("cat ")) {
                    const file = cmd.substring(4).trim();
                    if (PROJECT_CONTENT[file]) {
                        printHTML(`<div class="project-details card">${PROJECT_CONTENT[file]}</div>`);
                    } else {
                        printHTML(`<p class="error-msg">cat: ${file}: No such file or directory</p>`);
                    }
                } else {
                    printHTML(`<p class="error-msg">fish: command not found: ${cmd.split(" ")[0]}</p>`);
                }
                break;
        }

        window.scrollTo(0, document.body.scrollHeight);
    }

    function appendPrompt(cmd) {
        const block = document.createElement("div");
        block.className = "prompt-line";
        block.innerHTML = `<span class="prompt-sym">${promptSymbol}</span><span class="cmd-text">${cmd}</span>`;
        terminalOutput.appendChild(block);
    }

    function printHTML(html) {
        const block = document.createElement("div");
        block.className = "log-block";
        block.innerHTML = html;
        terminalOutput.appendChild(block);
    }

    // Focus input when clicking anywhere on body
    document.body.addEventListener("click", (e) => {
        if (e.target.tagName !== "A" && e.target.tagName !== "SPAN" && !e.target.classList.contains("clickable-cmd") && !e.target.classList.contains("exa-title")) {
            inputField.focus();
        }
    });
});
