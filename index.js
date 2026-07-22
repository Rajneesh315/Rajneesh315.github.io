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
    "ls",
    "ls -l",
    "ls ./projects",
    "ls -l ./projects",
    "ls projects",
    "ls -l projects",
    "cd projects",
    "cd .."
];

// Content Maps
const PROJECT_CONTENT = {
    "predictive_maintenance.txt": `<h3>Smart Predictive Maintenance System using Edge AI</h3>
        <p class="tech">[ C++, Python, ESP32, MPU6500 ]</p>
        <ul>
            <li>Engineered a self-contained embedded PdM node using an ESP32-S3 for localized processing.</li>
            <li>Built a DSP pipeline (High-Pass filtering & FFT) to extract 108 frequency-domain features.</li>
            <li>Deployed a "Dual-Brain" ML architecture (int8 Neural Network + K-Means detector) achieving 1ms inference times using 1.5 KB RAM.</li>
        </ul>
        <div class="placeholder-img">[ Placeholder: ESP32 Hardware Setup ]</div>`,
    "eda_linux.txt": `<h3>Electronic Design Automation (EDA) on Linux</h3>
        <p class="tech">[ KiCad, Ngspice ]</p>
        <ul>
            <li>Designed and simulated Colpitts and Hartley oscillators using an open-source toolchain.</li>
            <li>Validated simulation models against a physical hardware prototype measuring 48.3 kHz oscillation.</li>
        </ul>`,
    "robot_alarm.txt": `<h3>Autonomous Line-Following Robot & Alarm System</h3>
        <p class="tech">[ Arduino, C++ ]</p>
        <ul>
            <li>Designed an autonomous path-tracking robot using IR sensors and real-time motor control logic.</li>
        </ul>`
};

document.addEventListener("DOMContentLoaded", () => {
    const terminalOutput = document.getElementById("terminal-output");
    const inputLine = document.getElementById("input-line");
    const inputField = document.getElementById("terminal-input");
    const popupField = document.getElementById("autocomplete-popup");
    const promptSymElement = document.getElementById("active-prompt-sym");

    let promptSymbol = "$ "; // Default
    let sessionHistory = [];
    let isSudoMode = false;
    let currentSuggestions = [];
    let selectedSuggestionIndex = -1;
    let currentDir = "~";

    function updatePrompt() {
        promptSymbol = `${new Date().toLocaleTimeString()} ${currentDir} $ `;
        promptSymElement.innerHTML = promptSymbol;
    }

    // Set initial prompt
    updatePrompt();

    // Startup Sequence
    setTimeout(() => {
        const banner = `
█░░█ █▀▀ █░░ █░░ █▀▀█ 　 
█▀▀█ █▀▀ █░░ █░░ █░░█ 　 
▀░░▀ ▀▀▀ ▀▀▀ ▀▀▀ ▀▀▀▀ 　 

█░░░█ █▀▀█ █▀▀█ █░░ █▀▀▄ 
█▄█▄█ █░░█ █▄▄▀ █░░ █░░█ 
░▀░▀░ ▀▀▀▀ ▀░▀▀ ▀▀▀ ▀▀▀░`;

        printHTML(`<div class="ascii-art">${banner}</div>`);
        printHTML(`<p>Try running some of these commands: </p>
        <div><span class="clickable-cmd" onclick="window.runCommand('whoami')">whoami</span></div>
        <div><span class="clickable-cmd" onclick="window.runCommand('cat experience.txt')">cat experience.txt</span></div>
        <div><span class="clickable-cmd" onclick="window.runCommand('ls ./projects')">ls ./projects</span></div>
        <div><span class="clickable-cmd" onclick="window.runCommand('skillfetch')">skillfetch</span></div>
        <div><span class="clickable-cmd" onclick="window.runCommand('pacman -Qi Raj | grep &quot;Contacts&quot;')">pacman -Qi Raj | grep "Contacts"</span></div>`);
        inputLine.style.display = "flex";
        inputField.focus();
    }, 100);

    // Autocomplete Logic
    function renderPopup() {
        if (currentSuggestions.length === 0) {
            popupField.style.display = "none";
            return;
        }
        popupField.innerHTML = "";
        currentSuggestions.forEach((cmd, idx) => {
            const li = document.createElement("li");
            li.textContent = cmd;
            if (idx === selectedSuggestionIndex) {
                li.classList.add("selected");
            }
            li.addEventListener("mousedown", (e) => {
                e.preventDefault();
                inputField.value = cmd;
                popupField.style.display = "none";
                inputField.focus();

                // Immediately execute if clicked
                currentSuggestions = [];
                handleCommand(cmd);
            });
            popupField.appendChild(li);
        });
        popupField.style.display = "block";
    }

    inputField.addEventListener("input", () => {
        if (isSudoMode) return;
        const val = inputField.value;
        if (val.length === 0) {
            currentSuggestions = [];
            renderPopup();
            return;
        }
        currentSuggestions = COMMANDS.filter(cmd => cmd.toLowerCase().includes(val.toLowerCase()));
        selectedSuggestionIndex = currentSuggestions.length > 0 ? 0 : -1;
        renderPopup();
    });

    inputField.addEventListener("keydown", (e) => {
        if (isSudoMode) {
            if (e.key === "Enter") {
                e.preventDefault();
                printHTML(`<p class="error-msg">su: Authentication failure</p>`);
                isSudoMode = false;
                inputField.type = "text";
                updatePrompt();
                inputField.value = "";
                return;
            }
            return;
        }

        if (e.key === " " && inputField.value.trim() === "") {
            e.preventDefault();
            currentSuggestions = COMMANDS.filter(c => !sessionHistory.includes(c));
            selectedSuggestionIndex = currentSuggestions.length > 0 ? 0 : -1;
            renderPopup();
            return;
        }

        if (popupField.style.display === "block") {
            if (e.key === "ArrowDown") {
                e.preventDefault();
                selectedSuggestionIndex = (selectedSuggestionIndex + 1) % currentSuggestions.length;
                renderPopup();
                return;
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                selectedSuggestionIndex = (selectedSuggestionIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
                renderPopup();
                return;
            } else if (e.key === "Tab" || e.key === "ArrowRight") {
                e.preventDefault();
                if (selectedSuggestionIndex >= 0 && selectedSuggestionIndex < currentSuggestions.length) {
                    inputField.value = currentSuggestions[selectedSuggestionIndex];
                    currentSuggestions = [];
                    renderPopup();
                }
                return;
            } else if (e.key === "Escape") {
                currentSuggestions = [];
                renderPopup();
                return;
            }
        }

        if (e.key === "Enter") {
            e.preventDefault();
            let cmd = inputField.value.trim();
            if (popupField.style.display === "block" && selectedSuggestionIndex >= 0 && selectedSuggestionIndex < currentSuggestions.length) {
                cmd = currentSuggestions[selectedSuggestionIndex];
            }
            currentSuggestions = [];
            renderPopup();
            handleCommand(cmd);
        } else if (e.key === "Tab") {
            e.preventDefault();
        }
    });

    inputField.addEventListener("blur", () => {
        popupField.style.display = "none";
    });
    inputField.addEventListener("focus", () => {
        if (currentSuggestions.length > 0) {
            popupField.style.display = "block";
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
        inputLine.style.display = "none";

        if (!sessionHistory.includes(cmd) && COMMANDS.includes(cmd)) {
            sessionHistory.push(cmd);
        }

        if (cmd === "su" || cmd === "sudo") {
            isSudoMode = true;
            inputField.type = "password";
            setTimeout(() => {
                promptSymElement.innerHTML = "Password: ";
                inputLine.style.display = "flex";
                inputField.focus();
                window.scrollTo(0, document.body.scrollHeight);
            }, 150);
            return;
        }

        executeCommand(cmd);

        setTimeout(() => {
            updatePrompt();
            inputLine.style.display = "flex";
            inputField.focus();
            window.scrollTo(0, document.body.scrollHeight);
        }, 150);
    }

    function executeCommand(cmd) {
        if (cmd.startsWith("cd ")) {
            let dir = cmd.substring(3).trim();
            if (dir === "projects" || dir === "./projects" || dir === "projects/") {
                currentDir = "~/projects";
            } else if (dir === ".." || dir === "~") {
                currentDir = "~";
            } else {
                printHTML(`<p class="error-msg">cd: ${dir}: No such file or directory</p>`);
            }
            return;
        }

        let parts = cmd.split(" ").filter(Boolean);
        let baseCmd = parts[0];

        if (baseCmd === "clear") {
            terminalOutput.innerHTML = "";
        } else if (baseCmd === "whoami") {
            printHTML(`<h1>Rajneesh Kumar</h1>
					<p class="bio">Electronics and Communication Engineering Undergrad at USICT<br>Delhi, India</p>`);
        } else if (baseCmd === "skillfetch") {
            printHTML(`<ul class="skills-list">
						<li><strong>Languages:</strong> Python (Pandas, NumPy, Matplotlib), C, C++, SQL/MySQL, Bash Scripting</li>
						<li><strong>Systems & Linux:</strong> Arch Linux (5+ years), Package/Dependency Management, Kernel Troubleshooting, Bootloader Management (GRUB/Systemd-boot), Driver Debugging</li>
						<li><strong>Hardware & Embedded:</strong> ESP32, STM32, Arduino, TinyML, I2C/SPI Protocols, Robotics</li>
						<li><strong>Developer Tools:</strong> Git/GitHub, Wireshark, KiCad (PCB Design), Ngspice, MATLAB/Octave, OrCAD, Neovim</li>
					</ul>`);
        } else if (cmd === "history | grep achievements") {
            printHTML(`<ul class="achievements-list">
						<li><strong>Smart India Hackathon (SIH) 2025:</strong> Internal round qualifier with team "The Junction Crew".</li>
						<li><strong>3rd Place, "The Imitation Game" (Cryptography):</strong> Deciphered cryptographic puzzles in a field of 50+ teams (ACM Student Chapter, USICT).</li>
						<li><strong>Gold Medal:</strong> University-wide sports event (Men's Yoga).</li>
					</ul>`);
        } else if (cmd === "pacman -Qi Raj | grep \"Contacts\"") {
            printHTML(`<div class="card">
                        <p><strong>GitHub:</strong> <a href="https://github.com/Rajneesh315" target="_blank">github.com/Rajneesh315</a></p>
                        <p><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/god-of-night" target="_blank">linkedin.com/in/god-of-night</a></p>
                        <p><strong>Codeforces:</strong> <a href="https://codeforces.com/profile/god_of_night" target="_blank">codeforces.com/profile/god_of_night</a></p>
                        <p><strong>Email:</strong> <a href="mailto:rajneesh.6316412824@std.ggsipu.ac.in">rajneesh.6316412824@std.ggsipu.ac.in</a></p>
                    </div>`);
        } else if (baseCmd === "uname") {
            printHTML(`<p>Rajneesh Kumar B.Tech 2024-28 ECE Edge-AI GNU/Linux Delhi, India</p>`);
        } else if (baseCmd === "neofetch" || baseCmd === "fastfetch" || baseCmd === "fetch") {
            const fastfetchAscii = `                                         ┌────────────────────────────────────────────────────────────┐
                                          rajneesh@ThinqArch
                                         └────────────────────────────────────────────────────────────┘
                                                                                   
                                         ┌────────────────────────────────────────────────────────────┐
                  .                       About
                 / \\                     │ ├ -> Rajneesh Kumar
                /   \\                    │ ├ -> Arch Linux x86_64
               /     \\                   │ └ -> fish 4.8.1
              /       \\                   EDUCATION
             /&gt;,       \\                 │ ├ -> CBSE 12th - 77.4%
            /  \`*.      \\                │ ├ -> CBSE 10th - 93.1%
           /      \`      \\               │ ├ -> B. Tech ECE - GGSIPU
          /               \\              │ ├ -> Graduation - 2028
         /                 \\             │ └ -> batman.png
        /      ,.-+-..      \\             Skills
       /      ,/'   \`\.       \\           │ ├ -> C, C++, Python, Rust, Bash
      /      .|'     \`|.   _  \\          │ ├ -> ESP32, Arduino, KiCad, Ngspice
     /       :|.     ,|;    \`+.\\         │ ├ -> Arch Linux, Kernel, Drivers
    /        .\:     ;/,      "< \\        │ ├ -> <a href="https://github.com/Rajneesh315" target="_blank">github.com/Rajneesh315</a>
   /     __,--+"     "+--.__     \\       │ ├ -> <a href="https://linkedin.com/in/god-of-night" target="_blank">linkedin.com/in/god-of-night</a>
  /  _,+'"                 "'+._  \\      │ ├ -> 8.18 GiB / 16.00 GiB (51%)
 /,-'                           \`-.\\     │ ├ -> 11.66 MiB / 4.00 GiB (0%)
'                                   '    │ ├ -> 19 hours, 52 mins
                                         └────────────────────────────────────────────────────────────┘`;
            printHTML(`<div class="ascii-art" style="font-family: monospace; white-space: pre;">${fastfetchAscii}</div>`);
        } else if (baseCmd === "ls") {
            let isLong = parts.includes("-l");
            let dirArg = parts.find((a, i) => i > 0 && !a.startsWith("-"));
            let targetDir = currentDir;
            if (dirArg) {
                if (dirArg === "projects" || dirArg === "./projects" || dirArg === "projects/") {
                    targetDir = "~/projects";
                } else if (dirArg === ".." || dirArg === "~") {
                    targetDir = "~";
                } else {
                    printHTML(`<p class="error-msg">ls: cannot access '${dirArg}': No such file or directory</p>`);
                    return;
                }
            }

            if (targetDir === "~") {
                if (isLong) {
                    printHTML(`<div class="exa-table">
                        <div class="exa-row"><div class="exa-cell tech-stack">[ Directory ]---</div><div class="exa-cell exa-date">[2023]</div><div class="exa-cell"><span class="clickable-cmd exa-title" onclick="window.runCommand('cd projects')">projects/</span></div></div>
                        <div class="exa-row"><div class="exa-cell tech-stack">[ Markdown ]---</div><div class="exa-cell exa-date">[2023]</div><div class="exa-cell"><span class="clickable-cmd exa-title" onclick="window.runCommand('cat experience.txt')">experience.txt</span></div></div>
                    </div>`);
                } else {
                    printHTML(`<p><span class="clickable-cmd exa-title" onclick="window.runCommand('cd projects')">projects</span>&nbsp;&nbsp;<span class="clickable-cmd exa-title" onclick="window.runCommand('cat experience.txt')">experience.txt</span></p>`);
                }
            } else if (targetDir === "~/projects") {
                let pfx = (currentDir === "~") ? "projects/" : "";
                if (isLong) {
                    printHTML(`<div class="exa-table">
                        <div class="exa-row"><div class="exa-cell tech-stack">[ C++, Python, ESP32, MPU6500 ]---</div><div class="exa-cell exa-date">[2023]</div><div class="exa-cell"><span class="clickable-cmd exa-title" onclick="window.runCommand('cat ${pfx}predictive_maintenance.txt')">predictive_maintenance.txt</span></div></div>
                        <div class="exa-row"><div class="exa-cell tech-stack">[ KiCad, Ngspice ]---</div><div class="exa-cell exa-date">[2023]</div><div class="exa-cell"><span class="clickable-cmd exa-title" onclick="window.runCommand('cat ${pfx}eda_linux.txt')">eda_linux.txt</span></div></div>
                        <div class="exa-row"><div class="exa-cell tech-stack">[ Arduino, C++ ]---</div><div class="exa-cell exa-date">[2023]</div><div class="exa-cell"><span class="clickable-cmd exa-title" onclick="window.runCommand('cat ${pfx}robot_alarm.txt')">robot_alarm.txt</span></div></div>
                    </div>`);
                } else {
                    printHTML(`<p><span class="clickable-cmd exa-title" onclick="window.runCommand('cat ${pfx}predictive_maintenance.txt')">predictive_maintenance.txt</span>&nbsp;&nbsp;<span class="clickable-cmd exa-title" onclick="window.runCommand('cat ${pfx}eda_linux.txt')">eda_linux.txt</span>&nbsp;&nbsp;<span class="clickable-cmd exa-title" onclick="window.runCommand('cat ${pfx}robot_alarm.txt')">robot_alarm.txt</span></p>`);
                }
            }
        } else if (baseCmd === "cat") {
            let file = cmd.substring(4).trim();
            if (file.startsWith("./")) {
                file = file.substring(2);
            }
            if (currentDir === "~/projects" && !file.includes("/")) {
                file = "projects/" + file;
            }

            if (file === "experience.txt") {
                printHTML(`<div class="card">
						<p>Research Intern at CPS Lab, IIC DU South Campus (Jun 2026 - Present). Focus: Investigating periodic federated weight-averaging across digital twin instances to improve sim-to-sim transfer robustness for robotic manipulation tasks.</p>
					</div>`);
            } else if (file.startsWith("projects/") && PROJECT_CONTENT[file.substring(9)]) {
                printHTML(`<div class="project-details card">${PROJECT_CONTENT[file.substring(9)]}</div>`);
            } else if (PROJECT_CONTENT[file]) {
                printHTML(`<div class="project-details card">${PROJECT_CONTENT[file]}</div>`);
            } else {
                printHTML(`<p class="error-msg">cat: ${cmd.substring(4).trim()}: No such file or directory</p>`);
            }
        } else {
            printHTML(`<p class="error-msg">fish: command not found: ${baseCmd}</p>`);
        }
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
        if (e.target.tagName !== "A" && e.target.tagName !== "SPAN" && !e.target.classList.contains("clickable-cmd") && !e.target.classList.contains("exa-title") && e.target.tagName !== "LI") {
            inputField.focus();
        }
    });
});
