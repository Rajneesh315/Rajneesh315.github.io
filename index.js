"use strict";

const PROJECTS = {
    "predictive_maintenance.txt": {
        title: "Smart Predictive Maintenance System using Edge AI",
        stack: "C++, Python, ESP32-S3, MPU6500, TinyML",
        date: "Feb 2026 – May 2026",
        description: "Built an offline vibration-monitoring node with a high-pass filter, FFT feature extraction, an int8 neural network and a K-Means anomaly detector.",
        details: ["Extracted 108 frequency-domain features from three-axis vibration data.", "Reached 94.7% test accuracy with the int8 model, with 1 ms inference in 1.5 KB RAM and 16.4 KB flash.",
            "Put the display and the accelerometer on separate I2C buses, and slowed the sensor bus to 100 kHz to stop corrupted readings.",
            "Traced a day of failed sensor reads to a misprinted module: the board is labelled MPU6050, but the chip is an MPU6500 and needs a different library.",
            "Entered it in the ElectronicWings Project Challenge 2026."],
        link: "https://github.com/Rajneesh315/Predicitive-Maintenance-System-on-ESP32-S3",
        moreLinks: [
            ["https://www.youtube.com/watch?v=v1-T4c_Oocw", "Watch the prototype demo (1:56)"],
            ["https://www.electronicwings.com/users/RajneeshKumar/projects/6672/predicting-machinery-fault-by-analyzing-vibrations", "Read the ElectronicWings write-up"]
        ],
        shown: 1,
        images: [
            ["predictive-maintenance/esp32-motor-test-rig.webp", "ESP32 and sensor connected to the motor test rig", "Hardware setup", 947, 1060],
            ["predictive-maintenance/esp32-sensor-display-wiring.webp", "Wiring diagram for the ESP32 and display", "Circuit wiring"],
            ["predictive-maintenance/classifier-validation-results.webp", "Edge Impulse validation results for the quantized classifier", "Validation results in Edge Impulse"],
            ["predictive-maintenance/oled-normal-to-anomaly.mp4", "Display changing from a normal reading to an anomaly alert", "Live readings, from normal to anomaly"]
        ]
    },
    "eda_linux.txt": {
        title: "Electronic Design Automation on Linux",
        stack: "KiCad, Ngspice, Linux",
        date: "Nov 2025",
        description: "Designed and simulated Colpitts and Hartley oscillators with an open-source EDA toolchain.",
        details: [
            "Built the Colpitts oscillator on a breadboard and measured 48.3 kHz on an oscilloscope, against 58.3 kHz in simulation.",
            "Analysed the Hartley oscillator in simulation, including the distortion it shows at low frequencies."
        ],
        shown: 2,
        images: [
            ["oscillators/colpitts-breadboard.webp", "Colpitts oscillator built on a breadboard with labelled components", "Colpitts hardware prototype", 1400, 1012],
            ["oscillators/colpitts-oscilloscope-output.webp", "Tektronix oscilloscope showing the Colpitts output waveform", "Measured Colpitts output", 1400, 978],
            ["oscillators/colpitts-schematic.webp", "KiCad schematic of the Colpitts oscillator with practical component values", "Colpitts schematic, as built"],
            ["oscillators/colpitts-ngspice-simulation.webp", "Ngspice plot of the simulated Colpitts output", "Colpitts simulation"],
            ["oscillators/hartley-schematic.webp", "KiCad schematic of the Hartley oscillator", "Hartley schematic"],
            ["oscillators/hartley-ngspice-simulation.webp", "Ngspice plot of the simulated Hartley output", "Hartley simulation"]
        ]
    },
    "fpga_accelerator.txt": {
        title: "FPGA-Based AI Accelerator for a Feed-Forward Neural Network",
        stack: "Verilog, Python, Vivado, PYNQ-Z2, RISC-V",
        date: "2026",
        description: "Compared a PicoRV32 software inference path with a custom Verilog accelerator for bearing fault detection. Built by a team of five.",
        details: ["Implemented and verified fixed-point neural-network datapath components.", "Averaged 206 cycles per inference in hardware against 30,382 in software, about 147 times fewer. Both versions matched all 20 test vectors."],
        link: "https://github.com/Nitin-Shukla-eng/AI-Accelerator-on-FPGA",
        shown: 2,
        images: [
            ["fpga/pynq-z2-board.webp", "PYNQ-Z2 FPGA board powered on", "PYNQ-Z2 board", 900, 1200],
            ["fpga/hardware-vs-software-speedup.svg", "Chart comparing software and hardware inference cycles", "Inference speedup", 820, 420],
            ["fpga/system-data-flow.svg", "FPGA system data flow diagram", "System data flow"],
            ["fpga/accelerator-datapath.svg", "Internal neural-network accelerator datapath", "Accelerator datapath"],
            ["fpga/rtl-simulation-waveform.png", "RTL integration simulation waveform", "Simulation waveform"],
            ["fpga/accelerator-uart-results.webp", "Serial output showing 20 of 20 correct predictions on the accelerator", "Accelerator results over UART"]
        ]
    },
    "robot_alarm.txt": {
        title: "Autonomous Line-Following Robot & Alarm System",
        stack: "Arduino, C++, IR sensors",
        date: "2023",
        description: "Designed a path-tracking robot using IR sensors and real-time motor control logic.",
        details: ["Built a separate laser-based security alarm on Arduino."]
    }
};

const EXPERIENCE = {
    title: "Research Intern · CPS Lab, IIC, University of Delhi South Campus",
    date: "Jun 2026 – Dec 2026",
    description: "Compared fixed physics, centralized domain randomization and two-client federated training for a simulated Franka Panda pick-and-place task.",
    details: [
        "Trained each approach for 3 million steps using SAC with HER in PyBullet. Federated clients retained separate replay buffers and shared policy updates.",
        "Across six unfamiliar physics settings, success was 33.58% for federated training, 32.42% for fixed physics and 12.42% for centralized randomization.",
        "The evaluation used one training run per method. No policy reached any of the 111 targets more than 5 cm above the cube’s resting height."
    ],
    link: "https://github.com/CPS-Lab-IIC-Projects/Federated_Domain_randomization_sim-to-sim",
    shown: 1,
    images: [
        ["internship/success-by-physics-setting.webp", "Success rates across nine tested physics settings", "Evaluation across physics settings", 1696, 1042],
        ["internship/success-by-target-height.webp", "Success counts grouped by target height", "Results by target height"],
        ["internship/training-reward-curve.webp", "Evaluation reward during training for the fixed-physics and centralized policies", "Reward during training"],
        ["internship/training-success-curve.webp", "Evaluation success rate during training for the fixed-physics and centralized policies", "Success rate during training"],
        ["internship/federated-pick-and-place-episode.mp4", "Simulated robot arm moving a cube to its target", "One successful episode from the federated policy"]
    ]
};

const ARCH_LOGO = [
    "                  .",
    "                 / \\",
    "                /   \\",
    "               /     \\",
    "              /       \\",
    "             />,       \\",
    "            /  `*.      \\",
    "           /      `      \\",
    "          /               \\",
    "         /                 \\",
    "        /      ,.-+-..      \\",
    "       /      ,/'   `.       \\",
    "      /      .|'     `|.   _  \\",
    "     /       :|.     ,|;    `+.\\",
    "    /        .\\:     ;/,     \"< \\",
    "   /     __,--+\"     \"+--.__     \\",
    "  /  _,+'\"                 \"'+._  \\",
    " /,-'                           `-.\\",
    "'                                   '"
].join("\n");

const FETCH_INFO = {
    "About": ["Rajneesh Kumar", "Arch Linux x86_64", "fish 4.8.1"],
    "Education": ["B.Tech ECE, USICT, GGSIPU", "Graduation 2028", "batman.png"],
    "Skills": ["C, C++, Python, Verilog, Rust, Bash", "ESP32, Arduino, KiCad, Ngspice, Vivado", "Arch Linux, Kernel, Drivers"],
    "System": ["Memory 8.18 GiB / 16.00 GiB (51%)", "Swap 11.66 MiB / 4.00 GiB (0%)", "Uptime 19 hours, 52 mins"]
};

const BANNER = `

██████╗░░█████╗░░░░░░██╗███╗░░██╗███████╗███████╗░██████╗██╗░░██╗
██╔══██╗██╔══██╗░░░░░██║████╗░██║██╔════╝██╔════╝██╔════╝██║░░██║
██████╔╝███████║░░░░░██║██╔██╗██║█████╗░░█████╗░░╚█████╗░███████║
██╔══██╗██╔══██║██╗░░██║██║╚████║██╔══╝░░██╔══╝░░░╚═══██╗██╔══██║
██║░░██║██║░░██║╚█████╔╝██║░╚███║███████╗███████╗██████╔╝██║░░██║
╚═╝░░╚═╝╚═╝░░╚═╝░╚════╝░╚═╝░░╚══╝╚══════╝╚══════╝╚═════╝░╚═╝░░╚═╝

██╗░░██╗██╗░░░██╗███╗░░░███╗░█████╗░██████╗░
██║░██╔╝██║░░░██║████╗░████║██╔══██╗██╔══██╗
█████═╝░██║░░░██║██╔████╔██║███████║██████╔╝
██╔═██╗░██║░░░██║██║╚██╔╝██║██╔══██║██╔══██╗
██║░╚██╗╚██████╔╝██║░╚═╝░██║██║░░██║██║░░██║
╚═╝░░╚═╝░╚═════╝░╚═╝░░░░░╚═╝╚═╝░░╚═╝╚═╝░░╚═╝`;

const CONTACTS_COMMAND = 'pacman -Qi Raj | grep "Contacts"';
const ACHIEVEMENTS_COMMAND = "history | grep achievements";

const COMMANDS = [
    "whoami", "cat experience.txt", "ls", "ls -l", "ls ./projects", "ls -l ./projects",
    ...Object.keys(PROJECTS).map(name => "cat projects/" + name),
    "skillfetch", ACHIEVEMENTS_COMMAND, CONTACTS_COMMAND,
    "neofetch", "fastfetch", "uname -a", "cd projects", "cd ..", "pwd", "help", "clear"
];

const MEDIA_ROOT = "resources/projects/";

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function commandButton(command, label = command) {
    return `<button type="button" class="clickable-cmd" data-command="${escapeHTML(command)}">${escapeHTML(label)}</button>`;
}

function externalLink(url, label) {
    return `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`;
}

function mediaLink([path, alt, caption], content) {
    return `<a href="${escapeHTML(MEDIA_ROOT + path)}" data-viewer data-alt="${escapeHTML(alt)}" title="${escapeHTML(caption)}">${content}</a>`;
}

function renderMedia(item) {
    const media = item.images || [];
    const figures = media.slice(0, item.shown).map(entry => {
        const [path, alt, caption, width, height] = entry;
        const image = `<img src="${escapeHTML(MEDIA_ROOT + path)}" alt="${escapeHTML(alt)}" style="--ratio: ${width / height}">`;
        return `<figure class="project-figure">${mediaLink(entry, image)}<figcaption>${escapeHTML(caption)}</figcaption></figure>`;
    }).join("");
    const links = media.slice(item.shown).map(entry =>
        `<li>${mediaLink(entry, escapeHTML(entry[0].split("/").pop()))}</li>`
    ).join("");
    return (figures ? `<div class="project-gallery">${figures}</div>` : "") +
        (links ? `<p class="media-heading">More images and clips:</p><ul>${links}</ul>` : "");
}

// A feh-style window. It steps through the media of the project it was opened from.
function createViewer(onClose) {
    const dialog = document.createElement("dialog");
    dialog.className = "viewer";
    dialog.innerHTML = '<div class="viewer-bar"><span class="viewer-title"></span>' +
        '<button type="button" data-step="-1" aria-label="Previous">&lt;</button>' +
        '<button type="button" data-step="1" aria-label="Next">&gt;</button>' +
        '<button type="button" data-close aria-label="Close">x</button></div>' +
        '<div class="viewer-stage"></div><p class="viewer-caption"></p>';
    document.body.appendChild(dialog);
    const title = dialog.querySelector(".viewer-title");
    const stage = dialog.querySelector(".viewer-stage");
    const caption = dialog.querySelector(".viewer-caption");
    let links = [];
    let index = 0;

    function show(next) {
        index = (next + links.length) % links.length;
        const link = links[index];
        const source = link.getAttribute("href");
        const isVideo = source.endsWith(".mp4");
        const media = document.createElement(isVideo ? "video" : "img");
        if (isVideo) {
            media.controls = media.muted = media.playsInline = media.autoplay = true;
            media.setAttribute("aria-label", link.dataset.alt);
        } else {
            media.alt = link.dataset.alt;
        }
        media.src = source;
        media.classList.toggle("vector", source.endsWith(".svg"));
        stage.replaceChildren(media);
        title.textContent = "feh [" + (index + 1) + " of " + links.length + "] - " + source.split("/").pop();
        caption.textContent = link.title;
    }

    dialog.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (event.target === dialog || button?.hasAttribute("data-close")) dialog.close();
        else if (button) show(index + Number(button.dataset.step));
    });
    dialog.addEventListener("keydown", event => {
        if (event.key === "q") {
            dialog.close();
        } else if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && event.target.tagName !== "VIDEO") {
            event.preventDefault();
            show(index + (event.key === "ArrowRight" ? 1 : -1));
        }
    });
    dialog.addEventListener("close", () => {
        stage.replaceChildren();
        onClose();
    });

    return link => {
        links = [...link.closest(".project-details").querySelectorAll("[data-viewer]")];
        show(links.indexOf(link));
        dialog.showModal();
    };
}

function renderLinks(item) {
    const links = [...(item.link ? [[item.link, "View repository"]] : []), ...(item.moreLinks || [])];
    return links.length ? `<p class="project-links">${links.map(([url, label]) => externalLink(url, label)).join("")}</p>` : "";
}

function renderCard(item) {
    return `<article class="card project-details"><h3>${escapeHTML(item.title)}</h3>` +
        (item.stack ? `<p class="tech">[ ${escapeHTML(item.stack)} ]</p>` : "") +
        `<p class="subtitle">${escapeHTML(item.date)}</p>` +
        `<p>${escapeHTML(item.description)}</p>` +
        `<ul>${item.details.map(detail => `<li>${escapeHTML(detail)}</li>`).join("")}</ul>` +
        renderLinks(item) + renderMedia(item) + "</article>";
}

function renderList(entries) {
    return `<ul>${entries.map(([label, text]) => `<li><strong>${label}:</strong> ${text}</li>`).join("")}</ul>`;
}

// Fonts draw the block characters at different widths, so measure the banner
// and let the stylesheet shrink it to fit narrow screens.
function fitBanner(banner) {
    const range = document.createRange();
    range.selectNodeContents(banner);
    const width = range.getBoundingClientRect().width / parseFloat(getComputedStyle(banner).fontSize);
    banner.style.setProperty("--art-width", (width + 0.1).toFixed(2));
}

function renderTable(rows) {
    return `<div class="exa-table">${rows.map(([kind, date, name]) =>
        `<div class="exa-row"><div class="exa-cell tech-stack">[ ${escapeHTML(kind)} ]</div>` +
        `<div class="exa-cell exa-date">${escapeHTML(date)}</div><div class="exa-cell">${name}</div></div>`
    ).join("")}</div>`;
}

function renderFetch() {
    const groups = Object.entries(FETCH_INFO).map(([heading, lines]) =>
        `<div>${heading}</div>` + lines.map((line, index) =>
            `<div class="fetch-line">${index === lines.length - 1 ? "└" : "├"} -&gt; ${escapeHTML(line)}</div>`
        ).join("")
    ).join("");
    return `<div class="fetch"><pre class="fetch-logo" aria-hidden="true">${escapeHTML(ARCH_LOGO)}</pre>` +
        `<div><div class="fetch-host">rajneesh@ThinqArch</div><div class="fetch-info">${groups}</div></div></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
    const output = document.getElementById("terminal-output");
    const inputLine = document.getElementById("input-line");
    const input = document.getElementById("terminal-input");
    const popup = document.getElementById("autocomplete-popup");
    const prompt = document.getElementById("active-prompt-sym");
    // On touch screens, focusing the input would open the keyboard over the output.
    const canHover = window.matchMedia("(hover: hover)").matches;
    const placeholder = canHover ? "press space for suggestions" : "type space for suggestions";
    const history = [];
    let historyIndex = 0;
    let directory = "~";
    let askingPassword = false;
    let suggestions = [];
    let selected = -1;

    function promptText() {
        return `${new Date().toLocaleTimeString()} ${directory} $ `;
    }

    function updatePrompt() {
        prompt.textContent = askingPassword ? "Password: " : promptText();
    }

    function focusInput() {
        input.focus({preventScroll: true});
    }

    function printHTML(markup) {
        const block = document.createElement("div");
        block.className = "log-block";
        block.innerHTML = markup;
        output.appendChild(block);
    }

    function printError(message) {
        printHTML(`<p class="error-msg">${escapeHTML(message)}</p>`);
    }

    function appendPrompt(symbolText, command) {
        const line = document.createElement("div");
        line.className = "prompt-line";
        line.innerHTML = `<span class="prompt-sym">${escapeHTML(symbolText)}</span><span class="cmd-text">${escapeHTML(command)}</span>`;
        output.appendChild(line);
        return line;
    }

    /* Suggestions */

    function showSuggestions(matches) {
        suggestions = matches;
        selected = matches.length ? 0 : -1;
        popup.replaceChildren(...matches.map((command, index) => {
            const option = document.createElement("li");
            option.id = "suggestion-" + index;
            option.setAttribute("role", "option");
            option.textContent = command;
            return option;
        }));
        popup.hidden = !matches.length;
        input.setAttribute("aria-expanded", String(!popup.hidden));
        if (popup.hidden) {
            input.removeAttribute("aria-activedescendant");
            return;
        }
        // Open upwards when the prompt is too close to the bottom of the window.
        const line = input.getBoundingClientRect();
        const below = window.innerHeight - line.bottom;
        popup.classList.toggle("above", below < popup.offsetHeight && line.top > below);
        markSelected();
    }

    function hideSuggestions() {
        showSuggestions([]);
    }

    function markSelected() {
        [...popup.children].forEach((option, index) => {
            option.classList.toggle("selected", index === selected);
            option.setAttribute("aria-selected", String(index === selected));
        });
        const option = popup.children[selected];
        input.setAttribute("aria-activedescendant", option.id);
        // Scroll the list only, never the page.
        if (option.offsetTop < popup.scrollTop) {
            popup.scrollTop = option.offsetTop;
        } else if (option.offsetTop + option.offsetHeight > popup.scrollTop + popup.clientHeight) {
            popup.scrollTop = option.offsetTop + option.offsetHeight - popup.clientHeight;
        }
    }

    function matchCommands(text) {
        const value = text.trim().toLowerCase();
        const rank = command => {
            const name = command.toLowerCase();
            return name === value ? 0 : name.startsWith(value) ? 1 : name.includes(value) ? 2 : 3;
        };
        return COMMANDS.filter(command => rank(command) < 3).sort((a, b) => rank(a) - rank(b));
    }

    /* Commands */

    // Resolves a path against the current directory, then the home and projects directories,
    // so links in earlier output keep working after a cd.
    function resolvePath(path) {
        const places = [directory, "~", "~/projects"].map(base => {
            const parts = path.startsWith("~") ? [] : base.split("/");
            for (const part of path.split("/")) {
                if (part === "..") {
                    if (parts.length > 1) parts.pop();
                } else if (part && part !== ".") {
                    parts.push(part);
                }
            }
            return parts.join("/");
        });
        const files = Object.keys(PROJECTS).map(name => "~/projects/" + name);
        const known = ["~", "~/projects", "~/experience.txt", ...files];
        return places.find(place => known.includes(place));
    }

    function changeDirectory(path = "~") {
        const target = resolvePath(path);
        if (target === "~" || target === "~/projects") {
            directory = target;
        } else {
            printError(`cd: ${path}: ${target ? "Not a directory" : "No such file or directory"}`);
        }
    }

    function list(args) {
        const long = args.some(arg => /^-\w*l/.test(arg));
        const path = args.find(arg => !arg.startsWith("-")) || ".";
        const target = resolvePath(path);
        if (!target) {
            printError(`ls: cannot access '${path}': No such file or directory`);
            return;
        }
        let rows;
        if (target === "~") {
            rows = [
                ["Directory", "", commandButton("ls projects", "projects/")],
                ["Text", EXPERIENCE.date, commandButton("cat experience.txt", "experience.txt")]
            ];
        } else if (target === "~/projects") {
            rows = Object.entries(PROJECTS).map(([name, project]) =>
                [project.stack, project.date, commandButton("cat projects/" + name, name)]);
        } else {
            printHTML(`<p>${escapeHTML(path)}</p>`);
            return;
        }
        printHTML(long ? renderTable(rows) : `<div class="file-list">${rows.map(row => row[2]).join("")}</div>`);
    }

    function printFile(path) {
        if (!path) {
            printError("cat: missing file name");
            return;
        }
        const target = resolvePath(path);
        if (target === "~/experience.txt") {
            printHTML(renderCard(EXPERIENCE));
        } else if (target === "~" || target === "~/projects") {
            printError(`cat: ${path}: Is a directory`);
        } else if (target) {
            printHTML(renderCard(PROJECTS[target.split("/").pop()]));
        } else {
            printError(`cat: ${path}: No such file or directory`);
        }
    }

    function printAchievements() {
        printHTML(renderList([
            ["Smart India Hackathon (SIH) 2025 &amp; 2026", "Cleared the internal hackathon round in both 2025 and 2026."],
            ["3rd Place, “The Imitation Game” (Cryptography)", "Secured 3rd place out of 50+ teams in the university-level competition organized by the ACM Student Chapter (USICT)."],
            ["2x Silver &amp; 1x Gold Medalist (Men’s Yoga)", "Won two silver medals (2026) and a gold medal (2025) in the university-wide sports meet yoga competition."]
        ]));
    }

    function printContacts() {
        const contacts = [
            ["GitHub", "https://github.com/Rajneesh315", "github.com/Rajneesh315"],
            ["LinkedIn", "https://linkedin.com/in/god-of-night", "linkedin.com/in/god-of-night"],
            ["Codeforces", "https://codeforces.com/profile/god_of_night", "codeforces.com/profile/god_of_night"]
        ];
        printHTML(`<div class="card">${contacts.map(([name, url, label]) =>
            `<p><strong>${name}:</strong> ${externalLink(url, label)}</p>`).join("")}` +
            '<p><strong>Email:</strong> <a href="mailto:rajneesh.6316412824@std.ggsipu.ac.in">rajneesh.6316412824@std.ggsipu.ac.in</a></p></div>');
    }

    function execute(command) {
        const [name, ...args] = command.split(/\s+/);
        if (command === ACHIEVEMENTS_COMMAND || command === "achievements") return printAchievements();
        if (command === CONTACTS_COMMAND || command === "contacts") return printContacts();
        switch (name) {
            case "clear":
                output.replaceChildren();
                break;
            case "help":
                printHTML(`<p>Available commands:</p><div class="command-list">${COMMANDS.map(entry => commandButton(entry)).join("")}</div>`);
                break;
            case "whoami":
                printHTML('<h1>Rajneesh Kumar</h1><p class="bio">Electronics and Communication Engineering Undergrad at USICT<br>Delhi, India</p>');
                break;
            case "skillfetch":
                printHTML(renderList([
                    ["Languages", "Python (PyTorch, Pandas, NumPy, Matplotlib), C, C++, Verilog HDL, SQL/MySQL, Bash Scripting"],
                    ["AI &amp; Robotics", "Reinforcement Learning (SAC, HER, Stable-Baselines3), Federated Learning (FedAvg), PyBullet, panda-gym, TinyML, TensorBoard"],
                    ["Systems &amp; Linux", "Arch Linux (5+ years), Package/Dependency Management, Kernel Troubleshooting, Bootloader Management (GRUB/Systemd-boot), Driver Debugging"],
                    ["Hardware &amp; Tools", "ZYNQ FPGA (PYNQ-Z2), ESP32, STM32, Arduino, I2C/SPI Protocols, Xilinx Vivado, Git/GitHub, KiCad, Ngspice, Wireshark, MATLAB/Octave, OrCAD, Neovim"]
                ]));
                break;
            case "neofetch":
            case "fastfetch":
            case "fetch":
                printHTML(renderFetch());
                break;
            case "uname":
                printHTML("<p>Rajneesh Kumar B.Tech 2024-28 ECE Edge-AI GNU/Linux Delhi, India</p>");
                break;
            case "pwd":
                printHTML(`<p>${directory.replace("~", "/home/rajneesh")}</p>`);
                break;
            case "history":
                printHTML(history.map(entry => `<div>${escapeHTML(entry)}</div>`).join(""));
                break;
            case "cd":
                changeDirectory(args[0]);
                break;
            case "ls":
                list(args);
                break;
            case "cat":
                printFile(args.join(" "));
                break;
            case "su":
            case "sudo":
                askingPassword = true;
                break;
            default:
                printError(`fish: Unknown command: ${name}`);
        }
    }

    function run(command) {
        command = command.trim();
        hideSuggestions();
        input.value = "";
        if (askingPassword) {
            // A command clicked at the password prompt cancels it. Typed text is never shown.
            leavePassword();
        }
        const line = appendPrompt(promptText(), command);
        if (command) {
            if (history.at(-1) !== command) history.push(command);
            execute(command);
        }
        historyIndex = history.length;
        input.classList.toggle("secret", askingPassword);
        input.placeholder = askingPassword ? "" : placeholder;
        updatePrompt();
        revealOutput(line);
    }

    function leavePassword() {
        askingPassword = false;
        input.value = "";
        input.classList.remove("secret");
        input.placeholder = placeholder;
        updatePrompt();
    }

    function rejectPassword() {
        const line = appendPrompt("Password: ", "");
        leavePassword();
        printError("su: Authentication failure");
        revealOutput(line);
    }

    // Puts the command at the top of the window, or shows the end of the page if the output is short.
    function revealOutput(line) {
        const top = line.isConnected ? line.getBoundingClientRect().top + window.scrollY - 16 : 0;
        window.scrollTo(0, top);
    }

    function recallHistory(step) {
        if (!history.length) return;
        historyIndex = Math.min(Math.max(historyIndex + step, 0), history.length);
        input.value = history[historyIndex] || "";
        input.setSelectionRange(input.value.length, input.value.length);
    }

    /* Events */

    input.addEventListener("input", () => {
        if (askingPassword) return;
        if (input.value && !input.value.trim()) {
            // Space on an empty prompt lists everything. Phone keyboards only report it here.
            input.value = "";
            showSuggestions(COMMANDS);
        } else {
            showSuggestions(input.value ? matchCommands(input.value) : []);
        }
    });

    input.addEventListener("keydown", event => {
        if (event.isComposing) return;
        const open = suggestions.length > 0;
        const control = event.ctrlKey && !event.altKey && !event.metaKey;
        if (control && event.key === "l") {
            event.preventDefault();
            output.replaceChildren();
            revealOutput(inputLine);
        } else if (control && event.key === "c" && input.selectionStart === input.selectionEnd) {
            event.preventDefault();
            const line = appendPrompt(prompt.textContent, askingPassword ? "" : input.value + "^C");
            hideSuggestions();
            leavePassword();
            revealOutput(line);
        } else if (event.key === "Enter") {
            event.preventDefault();
            if (askingPassword) {
                rejectPassword();
            } else {
                run(open ? suggestions[selected] : input.value);
            }
        } else if (askingPassword) {
            return;
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            if (open) {
                selected = (selected + step + suggestions.length) % suggestions.length;
                markSelected();
            } else {
                recallHistory(step);
            }
        } else if (open && ((event.key === "Tab" && !event.shiftKey) ||
            (event.key === "ArrowRight" && input.selectionStart === input.value.length))) {
            event.preventDefault();
            input.value = suggestions[selected];
            hideSuggestions();
        } else if (event.key === "Escape") {
            hideSuggestions();
        }
    });

    input.addEventListener("blur", hideSuggestions);
    popup.addEventListener("mousedown", event => event.preventDefault());

    const openViewer = createViewer(() => {
        if (canHover) focusInput();
    });

    document.addEventListener("click", event => {
        const media = event.target.closest("[data-viewer]");
        const button = event.target.closest("[data-command]");
        const option = event.target.closest("#autocomplete-popup li");
        if (media) {
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            openViewer(media);
        } else if (button || option) {
            run(button ? button.dataset.command : option.textContent);
            if (canHover) focusInput();
        } else if (!event.target.closest("a, button, dialog") && !String(window.getSelection())) {
            focusInput();
        }
    });

    printHTML(`<div class="ascii-art" role="img" aria-label="Rajneesh Kumar">${BANNER}</div>` +
        "<p>Try running some of these commands:</p><div class=\"command-list\">" +
        ["whoami", "cat experience.txt", "ls ./projects", "skillfetch", ACHIEVEMENTS_COMMAND, CONTACTS_COMMAND]
            .map(command => commandButton(command)).join("") +
        '</div><p>Or read my <a href="blogs.html">research notes</a>.</p>');
    fitBanner(output.querySelector(".ascii-art"));
    input.placeholder = placeholder;
    updatePrompt();
    inputLine.hidden = false;
    if (canHover) focusInput();
});
