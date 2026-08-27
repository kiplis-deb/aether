/* ========================================================
   Aether — Ultra-Futuristic & Hacker Animated Background Engine
   ======================================================== */

class AnimatedBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId || "particleCanvas");
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");
        
        this.width = 0;
        this.height = 0;
        this.animId = null;
        this.mouse = { x: -1000, y: -1000, active: false, targetRotX: 0, targetRotY: 0, rotX: 0, rotY: 0 };
        this.time = 0;
        
        this.variants = ["brain", "cyberdna", "hacker", "cybergrid", "quantumcore", "hexshield", "singularity", "matrix", "stars", "waves", "bioluminescent", "ameba"];
        
        // Detect if current page is the Home Page
        const isHomePage = (document.body && document.body.classList.contains("home-page")) || 
                           window.location.pathname.endsWith("home.html") || 
                           window.location.pathname === "/" || 
                           (window.location.pathname.endsWith(".html") === false && !window.location.pathname.includes("dashboard") && !window.location.pathname.includes("index"));
        
        this.isHomePage = isHomePage;
        if (isHomePage) {
            // Home page dedicated main theme is Cybergrid
            this.currentVariant = "cybergrid";
        } else {
            const saved = localStorage.getItem("nexus_bg_mode");
            this.currentVariant = (saved && this.variants.includes(saved)) ? saved : "brain";
        }
        this.prevVariant = this.currentVariant;
        this.state = {};
        
        // Scroll Animation State
        this.scroll = { y: 0, targetY: 0, smoothY: 0, progress: 0, velocity: 0 };
        this.shocks = [];
        
        this.init();
    }

    getColors() {
        const isCyber = document.documentElement.getAttribute("data-cyber") === "true";
        const theme = document.documentElement.getAttribute("data-theme");
        const isDark = (theme === "dark" || (!theme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) || isCyber;
        
        if (isCyber || this.currentVariant === "hacker") {
            return {
                primary: "#00ff41",
                secondary: "rgba(0, 255, 65, 0.6)",
                accent: "#00ff41",
                accent2: "#39ff14",
                accent3: "#ffffff",
                glow: "rgba(0, 255, 65, 0.85)",
                dim: "rgba(0, 255, 65, 0.2)",
                line: "rgba(0, 255, 65,",
                char: "#00ff41",
                palette: ["#00ff41", "#39ff14", "#ffffff", "#22c55e", "#a3e635"],
                grid: {
                    horizon: "rgba(0, 255, 65, 0.5)",
                    line: "rgba(0, 255, 65, 0.4)",
                    beam: "#00ff41",
                    glow: "rgba(0, 255, 65, 0.6)"
                }
            };
        }
        
        if (isDark) {
            return {
                primary: "#ffffff",
                secondary: "rgba(255, 255, 255, 0.7)",
                accent: "#ffffff",
                accent2: "#cccccc",
                accent3: "#999999",
                glow: "rgba(255, 255, 255, 0.5)",
                dim: "rgba(255, 255, 255, 0.15)",
                line: "rgba(255, 255, 255,",
                char: "#ffffff",
                palette: ["#ffffff", "#e5e5e5", "#cccccc", "#aaaaaa", "#888888", "#555555"],
                grid: {
                    horizon: "rgba(255, 255, 255, 0.4)",
                    line: "rgba(255, 255, 255, 0.25)",
                    beam: "#ffffff",
                    glow: "rgba(255, 255, 255, 0.45)"
                }
            };
        }

        return {
            primary: "#0f172a",
            secondary: "rgba(15, 23, 42, 0.75)",
            accent: "#0284c7",
            accent2: "#2563eb",
            accent3: "#3b82f6",
            glow: "rgba(2, 132, 199, 0.20)",
            dim: "rgba(15, 23, 42, 0.14)",
            line: "rgba(30, 41, 59,",
            char: "#0f172a",
            palette: ["#0284c7", "#2563eb", "#0f172a", "#334155", "#64748b"],
            grid: {
                horizon: "rgba(30, 41, 59, 0.35)",
                line: "rgba(30, 41, 59, 0.26)",
                beam: "#0284c7",
                glow: "rgba(2, 132, 199, 0.25)"
            }
        };
    }

    resize() {
        if (!this.canvas) return;
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
        this.initState();
    }

    setVariant(variant, isTemp) {
        if (variant === "random") {
            const available = this.variants.filter(v => v !== this.currentVariant);
            variant = available[Math.floor(Math.random() * available.length)];
        }
        if (!this.variants.includes(variant)) variant = "cybergrid";
        
        if (!isTemp) {
            this.prevVariant = variant;
            localStorage.setItem("nexus_bg_mode", variant);
        }
        this.currentVariant = variant;
        this.initState();
        this.updateSwitcherUI();
    }

    initState() {
        this.state = {};
        const colors = this.getColors();

        switch (this.currentVariant) {
            case "hacker": {
                const fontSize = 13;
                const columns = Math.floor(this.width / 24);
                const drops = [];
                const hexSnippets = [
                    "0x7FFF", "0x8048", "0xDEAD", "0xBABE", "0x1337", "0xC0DE", "0x00FF", "0x4141",
                    "NOP", "XOR", "MOV", "PUSH", "CALL", "RET", "JMP", "INT80",
                    "[AES-256]", "[SHA-512]", "[TLS_1.3]", "[SYS_CALL]", "[SQLI_PROBE]", "[PORT_SCAN]",
                    "[FIREWALL_OK]", "[INTRUSION_0]", "[PACKET_ENC]", "01101", "10110", "11001"
                ];

                for (let i = 0; i < columns; i++) {
                    drops.push({
                        y: Math.random() * -80,
                        speed: 1.4 + Math.random() * 3.0,
                        length: 10 + Math.floor(Math.random() * 16)
                    });
                }

                const blips = [];
                for (let i = 0; i < 6; i++) {
                    blips.push({
                        angle: Math.random() * Math.PI * 2,
                        dist: 40 + Math.random() * 120,
                        size: Math.random() * 3 + 2,
                        threat: i % 2 === 0 ? "SECURE" : "INTERCEPTED",
                        pulse: Math.random() * Math.PI * 2
                    });
                }

                const nodes = [];
                const nodeCount = Math.min(Math.floor((this.width * this.height) / 24000), 36);
                for (let i = 0; i < nodeCount; i++) {
                    nodes.push({
                        x: Math.random() * this.width,
                        y: Math.random() * this.height,
                        vx: (Math.random() - 0.5) * 0.9,
                        vy: (Math.random() - 0.5) * 0.9,
                        size: Math.random() * 2.5 + 1.5
                    });
                }

                this.state = { drops, fontSize, columns, hexSnippets, blips, nodes, radarAngle: 0 };
                break;
            }

            case "cybergrid": {
                const beams = [];
                for (let i = 0; i < 16; i++) {
                    beams.push({
                        lineIndex: Math.floor(Math.random() * 25) - 12,
                        z: Math.random() * 1000,
                        speed: 9 + Math.random() * 14,
                        length: 70 + Math.random() * 100,
                        color: colors.palette[Math.floor(Math.random() * colors.palette.length)]
                    });
                }
                this.state = { beams, scrollZ: 0 };
                break;
            }

            case "quantumcore": {
                const rings = [
                    { r: 160, tiltX: 0.8, tiltY: 0.3, speed: 0.012, dash: [18, 6, 8, 6], width: 2.0, color: colors.accent },
                    { r: 130, tiltX: -0.6, tiltY: 0.9, speed: -0.016, dash: [40, 10], width: 1.5, color: colors.accent2 },
                    { r: 100, tiltX: 0.4, tiltY: -0.8, speed: 0.022, dash: [6, 4], width: 1.6, color: "#ffffff" },
                    { r: 70, tiltX: -0.9, tiltY: -0.4, speed: -0.028, dash: [24, 8, 4, 8], width: 2.0, color: colors.accent }
                ];
                
                const electrons = [];
                for (let i = 0; i < 18; i++) {
                    electrons.push({
                        ring: i % rings.length,
                        angle: Math.random() * Math.PI * 2,
                        speed: 0.02 + Math.random() * 0.035,
                        size: Math.random() * 3.0 + 1.5
                    });
                }

                this.state = { rings, electrons };
                break;
            }

            case "cyberdna": {
                const basePairs = 48;
                const helix = [];
                for (let i = 0; i < basePairs; i++) {
                    helix.push({
                        pulse: Math.random() * Math.PI * 2,
                        pulseSpeed: 0.03 + Math.random() * 0.02
                    });
                }
                this.state = { helix, basePairs, rotY: 0 };
                break;
            }

            case "hexshield": {
                const hexSize = 36;
                const hexes = [];
                const cols = Math.ceil(this.width / (hexSize * 1.732)) + 2;
                const rows = Math.ceil(this.height / (hexSize * 1.5)) + 2;

                for (let r = 0; r < rows; r++) {
                    for (let c = 0; c < cols; c++) {
                        const x = c * hexSize * 1.732 + ((r % 2) * (hexSize * 1.732 / 2));
                        const y = r * hexSize * 1.5;
                        hexes.push({
                            x, y,
                            glow: 0,
                            pulse: Math.random() * Math.PI * 2
                        });
                    }
                }
                this.state = { hexes, hexSize };
                break;
            }

            case "singularity": {
                const count = Math.min(Math.floor((this.width * this.height) / 6500), 320);
                const photons = [];
                for (let i = 0; i < count; i++) {
                    photons.push({
                        dist: Math.random() * (Math.min(this.width, this.height) * 0.44) + 20,
                        angle: Math.random() * Math.PI * 2,
                        speed: (0.015 + Math.random() * 0.025),
                        size: Math.random() * 2.5 + 1.0,
                        z: (Math.random() - 0.5) * 60,
                        color: colors.palette[Math.floor(Math.random() * colors.palette.length)]
                    });
                }
                this.state = { photons, targetX: this.width / 2, targetY: this.height / 2, curX: this.width / 2, curY: this.height / 2 };
                break;
            }

            case "brain": {
                const count = Math.min(Math.floor((this.width * this.height) / 6000), 380);
                const points = [];
                for (let i = 0; i < count; i++) {
                    const side = i % 2 === 0 ? 1 : -1;
                    const u = (i / count) * Math.PI;
                    const v = (i * 1.6180339887) % (2 * Math.PI);
                    
                    const r = 1.0 + 0.25 * Math.sin(3 * u) * Math.cos(4 * v) + 0.16 * Math.sin(6 * v);
                    let x = r * Math.sin(u) * Math.cos(v) * 1.22 + (side * 0.26);
                    let y = -r * Math.cos(u) * 0.95;
                    let z = r * Math.sin(u) * Math.sin(v) * 1.42;
                    
                    if (y > 0.2) {
                        x *= 0.8;
                        z *= 0.8;
                    }
                    
                    const color = colors.palette[Math.floor(Math.random() * colors.palette.length)];
                    points.push({
                        ox: x, oy: y, oz: z,
                        x: x, y: y, z: z,
                        size: Math.random() * 2.8 + 1.2,
                        color: color,
                        pulse: Math.random() * Math.PI * 2,
                        pulseSpeed: 0.03 + Math.random() * 0.04,
                        glowBoost: 0
                    });
                }
                
                // Action Potential Impulses (Lightning fast neurotransmitter sparks)
                const pulses = [];
                for (let i = 0; i < 42; i++) {
                    pulses.push({
                        from: Math.floor(Math.random() * count),
                        to: Math.floor(Math.random() * count),
                        progress: Math.random(),
                        speed: 0.02 + Math.random() * 0.035,
                        color: colors.palette[i % colors.palette.length]
                    });
                }

                // Ambient Neural Bio-Photons
                const neuroDust = [];
                for (let i = 0; i < 50; i++) {
                    neuroDust.push({
                        x: (Math.random() - 0.5) * 3.5,
                        y: (Math.random() - 0.5) * 3.0,
                        z: (Math.random() - 0.5) * 3.5,
                        vx: (Math.random() - 0.5) * 0.008,
                        vy: (Math.random() - 0.5) * 0.008,
                        vz: (Math.random() - 0.5) * 0.008,
                        size: Math.random() * 2.2 + 0.8,
                        color: colors.palette[Math.floor(Math.random() * colors.palette.length)],
                        pulse: Math.random() * Math.PI * 2
                    });
                }

                // 3D Floating Polyhedra (Octahedrons, Icosahedrons, Cube, Star-Tetrahedron)
                const phi = (1 + Math.sqrt(5)) / 2;
                const polyhedra = [
                    {
                        type: "octahedron",
                        relX: 0.16, relY: 0.28,
                        r: 38,
                        rx: 0, ry: 0, rz: 0,
                        vrx: 0.014, vry: 0.022, vrz: 0.008,
                        color: colors.accent,
                        verts: [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],
                        edges: [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]]
                    },
                    {
                        type: "icosahedron",
                        relX: 0.14, relY: 0.78,
                        r: 42,
                        rx: 0, ry: 0, rz: 0,
                        vrx: -0.016, vry: 0.018, vrz: -0.01,
                        color: colors.accent2 || colors.accent,
                        verts: [
                            [-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],
                            [0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],
                            [phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]
                        ].map(v => {
                            const l = Math.hypot(v[0], v[1], v[2]);
                            return [v[0]/l, v[1]/l, v[2]/l];
                        }),
                        edges: [
                            [0,11],[0,5],[0,1],[0,7],[0,10],[1,5],[5,11],[11,10],[10,7],[7,1],
                            [3,9],[3,4],[3,2],[3,6],[3,8],[4,9],[9,8],[8,6],[6,2],[2,4],
                            [4,5],[5,9],[9,1],[1,8],[8,7],[7,6],[6,10],[10,2],[2,11],[11,4]
                        ]
                    },
                    {
                        type: "cube",
                        relX: 0.86, relY: 0.24,
                        r: 34,
                        rx: 0, ry: 0, rz: 0,
                        vrx: 0.018, vry: -0.015, vrz: 0.012,
                        color: colors.accent,
                        verts: [
                            [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
                            [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]
                        ].map(v => [v[0]*0.7, v[1]*0.7, v[2]*0.7]),
                        edges: [
                            [0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]
                        ]
                    },
                    {
                        type: "diamond",
                        relX: 0.84, relY: 0.76,
                        r: 36,
                        rx: 0, ry: 0, rz: 0,
                        vrx: -0.012, vry: 0.024, vrz: 0.016,
                        color: colors.accent2 || colors.accent,
                        verts: [[0,-1.4,0],[0,1.4,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1]],
                        edges: [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[3,4],[4,5],[5,2]]
                    }
                ];

                // Floating Holographic Hex Nodes
                const hexNodes = [];
                for (let i = 0; i < 7; i++) {
                    hexNodes.push({
                        x: Math.random() * this.width,
                        y: Math.random() * this.height,
                        vx: (Math.random() - 0.5) * 0.4,
                        vy: (Math.random() - 0.5) * 0.4,
                        size: 22 + Math.random() * 18,
                        rot: Math.random() * Math.PI * 2,
                        rotSpeed: (Math.random() - 0.5) * 0.02,
                        color: colors.palette[i % colors.palette.length]
                    });
                }

                this.state = { points, pulses, neuroDust, polyhedra, hexNodes, maxDist: 0.44, rotX: 0, rotY: 0 };
                break;
            }

            case "matrix": {
                const fontSize = 14;
                const columns = Math.floor(this.width / fontSize);
                const drops = [];
                const chars = "010101010101XYZABCDEF23456789§$%&=+-*/<>~#@";
                for (let i = 0; i < columns; i++) {
                    drops.push({
                        y: Math.random() * -100,
                        speed: 1.2 + Math.random() * 2.8,
                        length: 12 + Math.floor(Math.random() * 18)
                    });
                }
                this.state = { drops, fontSize, columns, chars };
                break;
            }

            case "stars": {
                const starCount = Math.min(Math.floor((this.width * this.height) / 5000), 260);
                const stars = [];
                for (let i = 0; i < starCount; i++) {
                    stars.push({
                        x: (Math.random() - 0.5) * this.width * 2,
                        y: (Math.random() - 0.5) * this.height * 2,
                        z: Math.random() * this.width,
                        pz: 0,
                        r: Math.random() * 1.8 + 0.6
                    });
                }
                this.state = { stars };
                break;
            }

            case "waves": {
                const waveCount = 6;
                const waves = [];
                for (let i = 0; i < waveCount; i++) {
                    waves.push({
                        amplitude: 38 + i * 15,
                        wavelength: 0.0028 + i * 0.001,
                        speed: 0.016 + i * 0.008,
                        phase: i * 1.2,
                        yOffset: this.height * (0.35 + i * 0.09)
                    });
                }
                this.state = { waves };
                break;
            }

            case "bioluminescent":
            case "ameba":
            default: {
                // Fallback to Cyber Grid
                const beams = [];
                for (let i = 0; i < 16; i++) {
                    beams.push({
                        lineIndex: Math.floor(Math.random() * 25) - 12,
                        z: Math.random() * 1000,
                        speed: 9 + Math.random() * 14,
                        length: 70 + Math.random() * 100,
                        color: colors.palette[Math.floor(Math.random() * colors.palette.length)]
                    });
                }
                this.state = { beams, scrollZ: 0 };
                break;
            }
        }
    }

    draw() {
        this.time += 0.016;
        this.ctx.clearRect(0, 0, this.width, this.height);
        const colors = this.getColors();

        switch (this.currentVariant) {
            case "hacker":
                this.drawHacker(colors);
                break;
            case "cybergrid":
                this.drawCybergrid(colors);
                break;
            case "quantumcore":
                this.drawQuantumCore(colors);
                break;
            case "cyberdna":
                this.drawCyberDNA(colors);
                break;
            case "hexshield":
                this.drawHexShield(colors);
                break;
            case "singularity":
                this.drawSingularity(colors);
                break;
            case "brain":
                this.drawBrain(colors);
                break;
            case "matrix":
                this.drawMatrix(colors);
                break;
            case "stars":
                this.drawStars(colors);
                break;
            case "waves":
                this.drawWaves(colors);
                break;
            default:
                this.drawCybergrid(colors);
                break;
        }

        this.animId = requestAnimationFrame(() => this.draw());
    }

    drawHacker(colors) {
        const { drops, fontSize, hexSnippets, blips, nodes } = this.state;
        if (!drops) return;

        this.ctx.fillStyle = "rgba(0, 255, 65, 0.02)";
        this.ctx.fillRect(0, 0, this.width, this.height);

        if (nodes) {
            for (let i = 0; i < nodes.length; i++) {
                const n1 = nodes[i];
                n1.x += n1.vx;
                n1.y += n1.vy;
                if (n1.x < 0 || n1.x > this.width) n1.vx *= -1;
                if (n1.y < 0 || n1.y > this.height) n1.vy *= -1;

                for (let j = i + 1; j < nodes.length; j++) {
                    const n2 = nodes[j];
                    const dx = n1.x - n2.x;
                    const dy = n1.y - n2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 140) {
                        const alpha = (1 - dist / 140) * 0.22;
                        this.ctx.beginPath();
                        this.ctx.moveTo(n1.x, n1.y);
                        this.ctx.lineTo(n2.x, n2.y);
                        this.ctx.strokeStyle = `rgba(0, 255, 65, ${alpha})`;
                        this.ctx.lineWidth = 0.9;
                        this.ctx.stroke();
                    }
                }

                this.ctx.beginPath();
                this.ctx.arc(n1.x, n1.y, n1.size, 0, Math.PI * 2);
                this.ctx.fillStyle = "#00ff41";
                this.ctx.fill();
            }
        }

        this.ctx.font = `${fontSize}px "Roboto Mono", monospace`;
        this.ctx.textAlign = "left";

        for (let i = 0; i < drops.length; i++) {
            const drop = drops[i];
            const x = i * 28 + 10;

            drop.y += drop.speed;
            if (drop.y * fontSize > this.height + 100 && Math.random() > 0.96) {
                drop.y = 0;
                drop.speed = 1.4 + Math.random() * 3.0;
            }

            for (let j = 0; j < drop.length; j++) {
                const yPos = (drop.y - j) * (fontSize + 4);
                if (yPos < 0 || yPos > this.height) continue;

                const tokenIndex = (i + j + Math.floor(this.time * 2)) % hexSnippets.length;
                const token = hexSnippets[tokenIndex];
                const alpha = Math.max(0, (1 - j / drop.length) * 0.4);

                if (j === 0) {
                    this.ctx.fillStyle = "#ffffff";
                    this.ctx.shadowColor = "#00ff41";
                    this.ctx.shadowBlur = 10;
                } else if (j === 1) {
                    this.ctx.fillStyle = "#39ff14";
                    this.ctx.shadowBlur = 6;
                } else {
                    this.ctx.fillStyle = `rgba(0, 255, 65, ${alpha})`;
                    this.ctx.shadowBlur = 0;
                }

                this.ctx.fillText(token, x, yPos);
            }
        }
        this.ctx.shadowBlur = 0;

        const rx = this.width > 900 ? this.width - 150 : this.width / 2;
        const ry = this.height > 600 ? this.height - 150 : this.height / 2;
        const radarR = 110;

        this.state.radarAngle = (this.state.radarAngle || 0) + 0.03;

        this.ctx.strokeStyle = "rgba(0, 255, 65, 0.3)";
        this.ctx.lineWidth = 1.2;
        for (let r = 30; r <= radarR; r += 26) {
            this.ctx.beginPath();
            this.ctx.arc(rx, ry, r, 0, Math.PI * 2);
            this.ctx.stroke();
        }

        this.ctx.beginPath();
        this.ctx.moveTo(rx - radarR, ry);
        this.ctx.lineTo(rx + radarR, ry);
        this.ctx.moveTo(rx, ry - radarR);
        this.ctx.lineTo(rx, ry + radarR);
        this.ctx.stroke();

        const sweepX = rx + Math.cos(this.state.radarAngle) * radarR;
        const sweepY = ry + Math.sin(this.state.radarAngle) * radarR;
        this.ctx.beginPath();
        this.ctx.moveTo(rx, ry);
        this.ctx.lineTo(sweepX, sweepY);
        this.ctx.strokeStyle = "#00ff41";
        this.ctx.lineWidth = 1.8;
        this.ctx.shadowColor = "#00ff41";
        this.ctx.shadowBlur = 10;
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;

        if (blips) {
            for (let i = 0; i < blips.length; i++) {
                const b = blips[i];
                b.pulse += 0.04;
                const bx = rx + Math.cos(b.angle) * b.dist;
                const by = ry + Math.sin(b.angle) * b.dist;

                this.ctx.beginPath();
                this.ctx.arc(bx, by, b.size + Math.sin(b.pulse) * 1.5, 0, Math.PI * 2);
                this.ctx.fillStyle = b.threat === "SECURE" ? "#00ff41" : "#ffffff";
                this.ctx.shadowColor = this.ctx.fillStyle;
                this.ctx.shadowBlur = 8;
                this.ctx.fill();
            }
            this.ctx.shadowBlur = 0;
        }
    }

    drawCybergrid(colors) {
        const horizonY = this.height * 0.52 + (this.mouse.active ? (this.mouse.y - this.height / 2) * 0.08 : 0);
        const fov = 350;
        const gridSpacing = 80;
        const totalLines = 26;

        this.state.scrollZ = (this.state.scrollZ + 3.5) % gridSpacing;

        const horizGrad = this.ctx.createRadialGradient(this.width / 2, horizonY, 0, this.width / 2, horizonY, this.width * 0.6);
        horizGrad.addColorStop(0, colors.grid.glow);
        horizGrad.addColorStop(0.4, colors.grid.horizon);
        horizGrad.addColorStop(1, "rgba(0,0,0,0)");
        this.ctx.fillStyle = horizGrad;
        this.ctx.fillRect(0, 0, this.width, this.height);

        const vpX = this.width / 2 + (this.mouse.active ? (this.mouse.x - this.width / 2) * 0.15 : 0);
        this.ctx.lineWidth = 1.2;

        for (let i = -totalLines / 2; i <= totalLines / 2; i++) {
            const xBottom = vpX + i * 110 * 1.5;
            this.ctx.beginPath();
            this.ctx.moveTo(vpX, horizonY);
            this.ctx.lineTo(xBottom, this.height + 20);
            this.ctx.strokeStyle = colors.grid.line;
            this.ctx.stroke();

            const xTop = vpX + i * 110 * 1.5;
            this.ctx.beginPath();
            this.ctx.moveTo(vpX, horizonY);
            this.ctx.lineTo(xTop, -20);
            this.ctx.strokeStyle = colors.grid.line;
            this.ctx.stroke();
        }

        for (let z = 10; z < 900; z += gridSpacing) {
            const currentZ = z - this.state.scrollZ;
            if (currentZ <= 0) continue;

            const scale = fov / (fov + currentZ);
            const y = horizonY + (this.height - horizonY) * (1 - scale * 0.85);
            const alpha = Math.min(1, scale * 1.5) * 0.4;

            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.strokeStyle = colors.line + alpha + ")";
            this.ctx.stroke();

            const yCeil = horizonY - (horizonY) * (1 - scale * 0.85);
            this.ctx.beginPath();
            this.ctx.moveTo(0, yCeil);
            this.ctx.lineTo(this.width, yCeil);
            this.ctx.strokeStyle = colors.line + (alpha * 0.7) + ")";
            this.ctx.stroke();
        }

        const { beams } = this.state;
        if (beams) {
            for (let i = 0; i < beams.length; i++) {
                const b = beams[i];
                b.z -= b.speed;
                if (b.z <= 0) {
                    b.z = 900;
                    b.lineIndex = Math.floor(Math.random() * totalLines) - totalLines / 2;
                }

                const scale1 = fov / (fov + b.z);
                const scale2 = fov / (fov + Math.min(900, b.z + b.length));
                
                const y1 = horizonY + (this.height - horizonY) * (1 - scale1 * 0.85);
                const y2 = horizonY + (this.height - horizonY) * (1 - scale2 * 0.85);
                const x1 = vpX + b.lineIndex * 110 * 1.5 * (1 - scale1 * 0.85);
                const x2 = vpX + b.lineIndex * 110 * 1.5 * (1 - scale2 * 0.85);

                this.ctx.beginPath();
                this.ctx.moveTo(x1, y1);
                this.ctx.lineTo(x2, y2);
                this.ctx.strokeStyle = b.color;
                this.ctx.lineWidth = Math.max(1.8, scale1 * 4.5);
                this.ctx.shadowColor = b.color;
                this.ctx.shadowBlur = 10;
                this.ctx.stroke();
            }
            this.ctx.shadowBlur = 0;
        }
    }

    drawQuantumCore(colors) {
        const { rings, electrons } = this.state;
        if (!rings) return;

        const cx = this.width > 900 ? this.width * 0.65 : this.width * 0.5;
        const cy = this.height * 0.48;

        const tiltX = (this.mouse.active ? (this.mouse.y - this.height / 2) * 0.002 : 0);
        const tiltY = (this.mouse.active ? (this.mouse.x - this.width / 2) * 0.002 : 0);

        const pulse = Math.sin(this.time * 3) * 6;
        const coreGrad = this.ctx.createRadialGradient(cx, cy, 0, cx, cy, 50 + pulse);
        coreGrad.addColorStop(0, "#ffffff");
        coreGrad.addColorStop(0.3, colors.accent);
        coreGrad.addColorStop(0.7, colors.accent2);
        coreGrad.addColorStop(1, "rgba(0,0,0,0)");
        this.ctx.fillStyle = coreGrad;
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, 55 + pulse, 0, Math.PI * 2);
        this.ctx.fill();

        for (let i = 0; i < rings.length; i++) {
            const r = rings[i];
            const angle = this.time * r.speed;

            this.ctx.save();
            this.ctx.translate(cx, cy);
            this.ctx.rotate(angle + tiltY);
            this.ctx.scale(1, Math.cos(r.tiltX + tiltX) * 0.6 + 0.35);

            this.ctx.beginPath();
            this.ctx.arc(0, 0, r.r, 0, Math.PI * 2);
            this.ctx.strokeStyle = r.color;
            this.ctx.lineWidth = r.width;
            this.ctx.setLineDash(r.dash);
            this.ctx.shadowColor = r.color;
            this.ctx.shadowBlur = 8;
            this.ctx.stroke();

            for (let j = 0; j < 8; j++) {
                const a = (j / 8) * Math.PI * 2;
                const px = Math.cos(a) * r.r;
                const py = Math.sin(a) * r.r;
                this.ctx.beginPath();
                this.ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                this.ctx.fillStyle = "#ffffff";
                this.ctx.fill();
            }

            this.ctx.restore();
        }
        this.ctx.setLineDash([]);
        this.ctx.shadowBlur = 0;

        if (electrons) {
            for (let i = 0; i < electrons.length; i++) {
                const el = electrons[i];
                const ring = rings[el.ring];
                el.angle += el.speed;

                const rx = Math.cos(el.angle) * ring.r;
                const ry = Math.sin(el.angle) * ring.r * (Math.cos(ring.tiltX + tiltX) * 0.6 + 0.35);
                
                const px = cx + rx;
                const py = cy + ry;

                this.ctx.beginPath();
                this.ctx.arc(px, py, el.size, 0, Math.PI * 2);
                this.ctx.fillStyle = "#ffffff";
                this.ctx.shadowColor = colors.accent;
                this.ctx.shadowBlur = 10;
                this.ctx.fill();
            }
            this.ctx.shadowBlur = 0;
        }
    }

    drawCyberDNA(colors) {
        const { helix, basePairs } = this.state;
        if (!helix) return;

        const cx = this.width > 900 ? this.width * 0.65 : this.width * 0.5;
        const startY = this.height * 0.12;
        const totalHeight = this.height * 0.76;
        const stepY = totalHeight / basePairs;
        const radius = Math.min(this.width, this.height) * 0.18;

        this.state.rotY += 0.015;

        for (let i = 0; i < basePairs; i++) {
            const angle = (i * 0.28) + this.state.rotY;
            const y = startY + i * stepY;

            const x1 = cx + Math.cos(angle) * radius;
            const z1 = Math.sin(angle) * radius;

            const x2 = cx + Math.cos(angle + Math.PI) * radius;
            const z2 = Math.sin(angle + Math.PI) * radius;

            const alpha = (z1 + radius) / (radius * 2) * 0.6 + 0.2;

            this.ctx.beginPath();
            this.ctx.moveTo(x1, y);
            this.ctx.lineTo(x2, y);
            this.ctx.strokeStyle = colors.line + alpha * 0.5 + ")";
            this.ctx.lineWidth = 1.2;
            this.ctx.stroke();

            const packetPos = (Math.sin(this.time * 2 + i * 0.4) + 1) / 2;
            const px = x1 + (x2 - x1) * packetPos;
            this.ctx.beginPath();
            this.ctx.arc(px, y, 2.0, 0, Math.PI * 2);
            this.ctx.fillStyle = colors.accent;
            this.ctx.fill();

            const size1 = Math.max(1, (z1 + radius) / (radius * 2) * 4 + 1.8);
            this.ctx.beginPath();
            this.ctx.arc(x1, y, size1, 0, Math.PI * 2);
            this.ctx.fillStyle = colors.accent;
            this.ctx.shadowColor = colors.accent;
            this.ctx.shadowBlur = 8;
            this.ctx.fill();

            const size2 = Math.max(1, (z2 + radius) / (radius * 2) * 4 + 1.8);
            this.ctx.beginPath();
            this.ctx.arc(x2, y, size2, 0, Math.PI * 2);
            this.ctx.fillStyle = colors.accent2;
            this.ctx.shadowColor = colors.accent2;
            this.ctx.shadowBlur = 8;
            this.ctx.fill();
        }
        this.ctx.shadowBlur = 0;
    }

    drawHexShield(colors) {
        const { hexes, hexSize } = this.state;
        if (!hexes) return;

        for (let i = 0; i < hexes.length; i++) {
            const h = hexes[i];
            
            const dx = h.x - this.mouse.x;
            const dy = h.y - this.mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 220) {
                h.glow = Math.max(h.glow, (1 - dist / 220) * 0.9);
            }
            h.glow *= 0.96;

            const alpha = 0.08 + h.glow * 0.75;

            this.ctx.beginPath();
            for (let j = 0; j < 6; j++) {
                const a = (j * Math.PI) / 3;
                const px = h.x + Math.cos(a) * hexSize * 0.95;
                const py = h.y + Math.sin(a) * hexSize * 0.95;
                if (j === 0) this.ctx.moveTo(px, py);
                else this.ctx.lineTo(px, py);
            }
            this.ctx.closePath();

            this.ctx.strokeStyle = colors.line + alpha + ")";
            this.ctx.lineWidth = h.glow > 0.1 ? 1.6 : 0.8;
            this.ctx.stroke();

            if (h.glow > 0.05) {
                this.ctx.fillStyle = colors.line + (h.glow * 0.22) + ")";
                this.ctx.fill();
            }
        }
    }

    drawSingularity(colors) {
        const { photons } = this.state;
        if (!photons) return;

        const targetX = this.mouse.active ? this.mouse.x : (this.width > 900 ? this.width * 0.62 : this.width * 0.5);
        const targetY = this.mouse.active ? this.mouse.y : this.height * 0.48;
        
        this.state.curX += (targetX - this.state.curX) * 0.06;
        this.state.curY += (targetY - this.state.curY) * 0.06;

        const cx = this.state.curX;
        const cy = this.state.curY;

        const ringGrad = this.ctx.createRadialGradient(cx, cy, 10, cx, cy, 80);
        ringGrad.addColorStop(0, "#000000");
        ringGrad.addColorStop(0.4, colors.accent);
        ringGrad.addColorStop(0.8, colors.accent2);
        ringGrad.addColorStop(1, "rgba(0,0,0,0)");
        this.ctx.fillStyle = ringGrad;
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, 85, 0, Math.PI * 2);
        this.ctx.fill();

        for (let i = 0; i < photons.length; i++) {
            const p = photons[i];
            p.angle += p.speed * (80 / (p.dist + 30));

            const x = cx + Math.cos(p.angle) * p.dist;
            const y = cy + Math.sin(p.angle) * p.dist * 0.45;

            const alpha = Math.min(1, (p.dist / 250) * 0.8 + 0.25);

            this.ctx.beginPath();
            this.ctx.arc(x, y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = alpha;
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1.0;
    }

    drawBrain(colors) {
        const { points, pulses, neuroDust, maxDist } = this.state;
        if (!points) return;

        // Smooth Scroll Interpolation
        this.scroll.smoothY += (this.scroll.targetY - this.scroll.smoothY) * 0.08;
        const scrollSpeed = Math.abs(this.scroll.targetY - this.scroll.smoothY) * 0.004;
        const scrollRotY = this.scroll.smoothY * 0.0032;
        const scrollRotX = Math.sin(this.scroll.progress * Math.PI * 2) * 0.42;
        const scrollScaleFactor = 1.0 + Math.sin(this.scroll.progress * Math.PI) * 0.38;
        const scrollShiftX = Math.sin(this.scroll.progress * Math.PI * 2) * (this.width > 900 ? 120 : 35);
        const scrollShiftY = (this.scroll.progress * 100 - 50);

        const targetRotY = this.time * 0.35 + scrollRotY + (this.mouse.active ? (this.mouse.x / this.width - 0.5) * 1.6 : 0);
        const targetRotX = Math.sin(this.time * 0.25) * 0.15 + scrollRotX + (this.mouse.active ? (this.mouse.y / this.height - 0.5) * 0.8 : 0);
        
        this.mouse.rotY += (targetRotY - this.mouse.rotY) * 0.06;
        this.mouse.rotX += (targetRotX - this.mouse.rotX) * 0.06;

        const cosY = Math.cos(this.mouse.rotY);
        const sinY = Math.sin(this.mouse.rotY);
        const cosX = Math.cos(this.mouse.rotX);
        const sinX = Math.sin(this.mouse.rotX);

        const cx = (this.width > 900 ? this.width * 0.65 : this.width * 0.5) + scrollShiftX;
        const cy = this.height * 0.45 + scrollShiftY;
        const scale = Math.min(this.width, this.height) * 0.34 * scrollScaleFactor;
        const fov = 420;

        // Draw Central Cerebral Energy Core / Plasma Corona
        const corePulse = Math.sin(this.time * 2.5) * 8 + scrollSpeed * 20;
        const coreGrad = this.ctx.createRadialGradient(cx, cy, 0, cx, cy, 75 + corePulse);
        coreGrad.addColorStop(0, colors.accent);
        coreGrad.addColorStop(0.35, colors.accent2 || colors.secondary);
        coreGrad.addColorStop(1, "rgba(0,0,0,0)");
        this.ctx.fillStyle = coreGrad;
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, 80 + corePulse, 0, Math.PI * 2);
        this.ctx.globalAlpha = 0.35;
        this.ctx.fill();
        this.ctx.globalAlpha = 1.0;

        // Update & Render Click Shockwaves
        for (let s = this.shocks.length - 1; s >= 0; s--) {
            const shock = this.shocks[s];
            shock.radius += shock.speed;
            shock.alpha = 1 - (shock.radius / shock.maxRadius);

            if (shock.alpha <= 0) {
                this.shocks.splice(s, 1);
                continue;
            }

            this.ctx.beginPath();
            this.ctx.arc(shock.x, shock.y, shock.radius, 0, Math.PI * 2);
            this.ctx.strokeStyle = colors.accent;
            this.ctx.lineWidth = 2.5 * shock.alpha;
            this.ctx.shadowColor = colors.accent;
            this.ctx.shadowBlur = 14;
            this.ctx.globalAlpha = shock.alpha * 0.75;
            this.ctx.stroke();
            this.ctx.shadowBlur = 0;
            this.ctx.globalAlpha = 1.0;
        }

        // Ambient Floating Bio-Photons
        if (neuroDust) {
            for (let i = 0; i < neuroDust.length; i++) {
                const d = neuroDust[i];
                d.x += d.vx;
                d.y += d.vy;
                d.z += d.vz;
                if (Math.abs(d.x) > 2) d.vx *= -1;
                if (Math.abs(d.y) > 1.8) d.vy *= -1;
                if (Math.abs(d.z) > 2) d.vz *= -1;

                const dx1 = d.x * cosY - d.z * sinY;
                const dz1 = d.z * cosY + d.x * sinY;
                const dy2 = d.y * cosX - dz1 * sinX;
                const dz2 = dz1 * cosX + d.y * sinX + 3.2;

                const dProjScale = fov / (fov + dz2 * 100);
                const dpx = dx1 * scale * dProjScale + cx;
                const dpy = dy2 * scale * dProjScale + cy;

                if (dpx >= 0 && dpx <= this.width && dpy >= 0 && dpy <= this.height) {
                    this.ctx.beginPath();
                    this.ctx.arc(dpx, dpy, d.size * dProjScale, 0, Math.PI * 2);
                    this.ctx.fillStyle = d.color;
                    this.ctx.globalAlpha = Math.max(0.15, Math.min(0.7, 1.2 - (dz2 - 2.5) * 0.5));
                    this.ctx.fill();
                }
            }
            this.ctx.globalAlpha = 1.0;
        }

        const projected = [];

        for (let i = 0; i < points.length; i++) {
            const p = points[i];
            p.pulse += p.pulseSpeed;
            if (p.glowBoost > 0) p.glowBoost *= 0.94;

            const breathe = 1 + Math.sin(this.time * 1.5 + p.oz * 2) * 0.035 + (scrollSpeed * 0.15);
            const x0 = p.ox * breathe;
            const y0 = p.oy * breathe;
            const z0 = p.oz * breathe;

            const x1 = x0 * cosY - z0 * sinY;
            const z1 = z0 * cosY + x0 * sinY;

            const y2 = y0 * cosX - z1 * sinX;
            const z2 = z1 * cosX + y0 * sinX + 3.2;

            const projScale = fov / (fov + z2 * 100);
            const px = x1 * scale * projScale + cx;
            const py = y2 * scale * projScale + cy;

            // Check shockwave proximity to boost synaptic glow
            for (let s = 0; s < this.shocks.length; s++) {
                const sh = this.shocks[s];
                const sdist = Math.hypot(px - sh.x, py - sh.y);
                if (Math.abs(sdist - sh.radius) < 28) {
                    p.glowBoost = 1.0;
                }
            }

            projected.push({
                x: px, y: py, z: z2,
                rawX: x0, rawY: y0, rawZ: z0,
                size: (p.size + Math.sin(p.pulse) * 0.7 + p.glowBoost * 3) * projScale * 1.3,
                color: p.color,
                glowBoost: p.glowBoost
            });
        }

        projected.sort((a, b) => b.z - a.z);

        // Render Neural Synaptic Filaments / Axons
        for (let i = 0; i < projected.length; i++) {
            const p1 = projected[i];
            for (let j = i + 1; j < projected.length; j++) {
                const p2 = projected[j];
                const dx = p1.rawX - p2.rawX;
                const dy = p1.rawY - p2.rawY;
                const dz = p1.rawZ - p2.rawZ;
                const dist3D = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist3D < maxDist) {
                    const depthAlpha = Math.max(0.04, (1 - dist3D / maxDist) * 0.32 + (p1.glowBoost + p2.glowBoost) * 0.4);
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = colors.line + depthAlpha + ")";
                    this.ctx.lineWidth = p1.glowBoost > 0.3 ? 1.8 : 0.9;
                    this.ctx.stroke();
                }
            }
        }

        // Render Synaptic Nodes
        for (let i = 0; i < projected.length; i++) {
            const p = projected[i];
            const alpha = Math.max(0.25, Math.min(1, 1.4 - (p.z - 2.5) * 0.6 + p.glowBoost * 0.6));

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, Math.max(1.2, p.size), 0, Math.PI * 2);
            this.ctx.fillStyle = p.glowBoost > 0.4 ? "#ffffff" : p.color;
            this.ctx.globalAlpha = alpha;
            this.ctx.fill();

            if (i % 6 === 0 || p.glowBoost > 0.3) {
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
                this.ctx.fillStyle = colors.accent;
                this.ctx.globalAlpha = alpha * 0.45;
                this.ctx.fill();
            }
        }

        // Render Action Potential Impulse Sparks
        if (pulses) {
            for (let i = 0; i < pulses.length; i++) {
                const pulse = pulses[i];
                pulse.progress += pulse.speed + (scrollSpeed * 0.04);
                if (pulse.progress >= 1) {
                    pulse.progress = 0;
                    pulse.from = Math.floor(Math.random() * points.length);
                    pulse.to = Math.floor(Math.random() * points.length);
                }
                const pA = projected[pulse.from];
                const pB = projected[pulse.to];
                if (pA && pB) {
                    const px = pA.x + (pB.x - pA.x) * pulse.progress;
                    const py = pA.y + (pB.y - pA.y) * pulse.progress;

                    // Traveling photon spark
                    this.ctx.beginPath();
                    this.ctx.arc(px, py, 2.6, 0, Math.PI * 2);
                    this.ctx.fillStyle = "#ffffff";
                    this.ctx.shadowColor = pulse.color || colors.accent;
                    this.ctx.shadowBlur = 10;
                    this.ctx.fill();

                    // Trailing energy tail
                    const trailPos = Math.max(0, pulse.progress - 0.15);
                    const tx = pA.x + (pB.x - pA.x) * trailPos;
                    const ty = pA.y + (pB.y - pA.y) * trailPos;
                    this.ctx.beginPath();
                    this.ctx.moveTo(tx, ty);
                    this.ctx.lineTo(px, py);
                    this.ctx.strokeStyle = pulse.color || colors.accent;
                    this.ctx.lineWidth = 2.0;
                    this.ctx.stroke();
                }
            }
            this.ctx.shadowBlur = 0;
        }

        // Gyroscopic Concentric HUD Rings around Brain
        const hudR1 = scale * 1.52;
        const hudR2 = scale * 1.84;
        
        this.ctx.save();
        this.ctx.translate(cx, cy);
        this.ctx.rotate(this.time * 0.12 + scrollRotY * 0.4);
        
        this.ctx.beginPath();
        this.ctx.arc(0, 0, hudR1, 0, Math.PI * 2);
        this.ctx.strokeStyle = colors.line + "0.18)";
        this.ctx.lineWidth = 1.0;
        this.ctx.setLineDash([18, 12, 6, 12]);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.arc(0, 0, hudR2, 0, Math.PI * 2);
        this.ctx.strokeStyle = colors.line + "0.12)";
        this.ctx.lineWidth = 1.1;
        this.ctx.setLineDash([48, 16, 8, 16]);
        this.ctx.stroke();

        // Crosshairs & Coordinate Markers
        for (let a = 0; a < 4; a++) {
            const ang = (a * Math.PI) / 2;
            const tx = Math.cos(ang) * hudR1;
            const ty = Math.sin(ang) * hudR1;
            this.ctx.beginPath();
            this.ctx.moveTo(tx - 6, ty);
            this.ctx.lineTo(tx + 6, ty);
            this.ctx.moveTo(tx, ty - 6);
            this.ctx.lineTo(tx, ty + 6);
            this.ctx.strokeStyle = colors.accent;
            this.ctx.lineWidth = 1.4;
            this.ctx.stroke();
        }
        this.ctx.restore();
        this.ctx.setLineDash([]);

        // Render 3D Floating Geometric Polyhedra (Octahedrons, Icosahedrons, Cube, Diamond)
        const { polyhedra } = this.state;
        if (polyhedra) {
            for (let pIdx = 0; pIdx < polyhedra.length; pIdx++) {
                const poly = polyhedra[pIdx];
                poly.rx += poly.vrx + scrollSpeed * 0.02;
                poly.ry += poly.vry + scrollSpeed * 0.02;
                poly.rz += poly.vrz;

                const polyCX = this.width * poly.relX + (this.mouse.active ? (this.mouse.x - this.width/2) * 0.04 : 0);
                const polyCY = this.height * poly.relY + Math.sin(this.time * 1.5 + pIdx) * 14 + (this.scroll.progress * 40 - 20);

                const cosPX = Math.cos(poly.rx);
                const sinPX = Math.sin(poly.rx);
                const cosPY = Math.cos(poly.ry);
                const sinPY = Math.sin(poly.ry);
                const cosPZ = Math.cos(poly.rz);
                const sinPZ = Math.sin(poly.rz);

                const polyProj = [];
                for (let v = 0; v < poly.verts.length; v++) {
                    const vert = poly.verts[v];
                    let x1 = vert[0] * cosPY - vert[2] * sinPY;
                    let z1 = vert[2] * cosPY + vert[0] * sinPY;
                    let y2 = vert[1] * cosPX - z1 * sinPX;
                    let z2 = z1 * cosPX + vert[1] * sinPX;
                    let x3 = x1 * cosPZ - y2 * sinPZ;
                    let y3 = y2 * cosPZ + x1 * sinPZ;

                    const px = x3 * poly.r + polyCX;
                    const py = y3 * poly.r + polyCY;
                    polyProj.push({ x: px, y: py, z: z2 });
                }

                // Draw Polyhedron Edges
                for (let e = 0; e < poly.edges.length; e++) {
                    const edge = poly.edges[e];
                    const v1 = polyProj[edge[0]];
                    const v2 = polyProj[edge[1]];
                    if (v1 && v2) {
                        const avgZ = (v1.z + v2.z) / 2;
                        const edgeAlpha = Math.max(0.12, 0.45 + avgZ * 0.35);
                        this.ctx.beginPath();
                        this.ctx.moveTo(v1.x, v1.y);
                        this.ctx.lineTo(v2.x, v2.y);
                        this.ctx.strokeStyle = colors.line + edgeAlpha + ")";
                        this.ctx.lineWidth = 1.2;
                        this.ctx.stroke();
                    }
                }

                // Draw Polyhedron Vertices
                for (let v = 0; v < polyProj.length; v++) {
                    const vp = polyProj[v];
                    this.ctx.beginPath();
                    this.ctx.arc(vp.x, vp.y, 2.2, 0, Math.PI * 2);
                    this.ctx.fillStyle = poly.color || colors.accent;
                    this.ctx.shadowColor = poly.color || colors.accent;
                    this.ctx.shadowBlur = 6;
                    this.ctx.fill();
                }
                this.ctx.shadowBlur = 0;
            }
        }

        // Render Floating Holographic Hex Nodes
        const { hexNodes } = this.state;
        if (hexNodes) {
            for (let h = 0; h < hexNodes.length; h++) {
                const hex = hexNodes[h];
                hex.x += hex.vx;
                hex.y += hex.vy;
                hex.rot += hex.rotSpeed;
                if (hex.x < -40) hex.x = this.width + 40;
                if (hex.x > this.width + 40) hex.x = -40;
                if (hex.y < -40) hex.y = this.height + 40;
                if (hex.y > this.height + 40) hex.y = -40;

                this.ctx.save();
                this.ctx.translate(hex.x, hex.y);
                this.ctx.rotate(hex.rot);

                // Outer Hexagon
                this.ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const a = (i * Math.PI) / 3;
                    const hx = Math.cos(a) * hex.size;
                    const hy = Math.sin(a) * hex.size;
                    if (i === 0) this.ctx.moveTo(hx, hy);
                    else this.ctx.lineTo(hx, hy);
                }
                this.ctx.closePath();
                this.ctx.strokeStyle = colors.line + "0.22)";
                this.ctx.lineWidth = 1.1;
                this.ctx.stroke();

                // Inner Triangle
                this.ctx.beginPath();
                for (let i = 0; i < 3; i++) {
                    const a = (i * 2 * Math.PI) / 3;
                    const hx = Math.cos(a + this.time) * (hex.size * 0.48);
                    const hy = Math.sin(a + this.time) * (hex.size * 0.48);
                    if (i === 0) this.ctx.moveTo(hx, hy);
                    else this.ctx.lineTo(hx, hy);
                }
                this.ctx.closePath();
                this.ctx.strokeStyle = colors.accent;
                this.ctx.lineWidth = 0.9;
                this.ctx.stroke();

                // Center Node
                this.ctx.beginPath();
                this.ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
                this.ctx.fillStyle = hex.color || colors.accent;
                this.ctx.fill();

                this.ctx.restore();
            }
        }

        this.ctx.globalAlpha = 1.0;
    }

    drawMatrix(colors) {
        const { drops, fontSize, chars } = this.state;
        if (!drops) return;

        this.ctx.font = fontSize + "px monospace";
        this.ctx.textAlign = "center";

        for (let i = 0; i < drops.length; i++) {
            const drop = drops[i];
            const x = i * fontSize + fontSize / 2;

            drop.y += drop.speed;
            if (drop.y * fontSize > this.height && Math.random() > 0.975) {
                drop.y = 0;
                drop.speed = 1.2 + Math.random() * 2.8;
            }

            for (let j = 0; j < drop.length; j++) {
                const yPos = (drop.y - j) * fontSize;
                if (yPos < 0 || yPos > this.height) continue;

                const char = chars[Math.floor(Math.random() * chars.length)];
                const alpha = Math.max(0, (1 - j / drop.length) * 0.4);

                if (j === 0) {
                    this.ctx.fillStyle = colors.primary;
                    this.ctx.shadowColor = colors.primary;
                    this.ctx.shadowBlur = 8;
                } else {
                    this.ctx.fillStyle = colors.line + alpha + ")";
                    this.ctx.shadowBlur = 0;
                }

                this.ctx.fillText(char, x, yPos);
            }
        }
        this.ctx.shadowBlur = 0;
    }

    drawStars(colors) {
        const { stars } = this.state;
        if (!stars) return;

        const cx = this.width / 2;
        const cy = this.height / 2;
        const speed = this.mouse.active ? 5 : 2.5;

        for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            s.pz = s.z;
            s.z -= speed;

            if (s.z <= 0) {
                s.z = this.width;
                s.pz = s.z;
                s.x = (Math.random() - 0.5) * this.width * 2;
                s.y = (Math.random() - 0.5) * this.height * 2;
            }

            const k = 250 / s.z;
            const pk = 250 / s.pz;

            const px = s.x * k + cx;
            const py = s.y * k + cy;
            const prevX = s.x * pk + cx;
            const prevY = s.y * pk + cy;

            if (px >= 0 && px <= this.width && py >= 0 && py <= this.height) {
                const alpha = Math.min(1, (1 - s.z / this.width) * 0.9);
                
                this.ctx.beginPath();
                this.ctx.moveTo(prevX, prevY);
                this.ctx.lineTo(px, py);
                this.ctx.strokeStyle = colors.line + alpha + ")";
                this.ctx.lineWidth = Math.max(0.6, (1 - s.z / this.width) * 2.4);
                this.ctx.stroke();

                this.ctx.beginPath();
                this.ctx.arc(px, py, Math.max(0.6, (1 - s.z / this.width) * 2.2), 0, Math.PI * 2);
                this.ctx.fillStyle = colors.primary;
                this.ctx.fill();
            }
        }
    }

    drawWaves(colors) {
        const { waves } = this.state;
        if (!waves) return;

        const points = 120;
        const step = this.width / points;

        for (let w = 0; w < waves.length; w++) {
            const wave = waves[w];
            this.ctx.beginPath();

            for (let i = 0; i <= points; i++) {
                const x = i * step;
                const distToMouse = Math.abs(x - this.mouse.x);
                const mouseEffect = distToMouse < 200 ? Math.sin((200 - distToMouse) / 200 * Math.PI) * 20 : 0;

                const y = wave.yOffset +
                    Math.sin(x * wave.wavelength + this.time * 2 + wave.phase) * wave.amplitude +
                    Math.cos(x * 0.001 + this.time) * 15 +
                    mouseEffect;

                if (i === 0) this.ctx.moveTo(x, y);
                else this.ctx.lineTo(x, y);
            }

            const alpha = 0.18 + w * 0.04;
            this.ctx.strokeStyle = colors.line + alpha + ")";
            this.ctx.lineWidth = 1.4;
            this.ctx.stroke();
        }
    }

    createSwitcherUI() {
        if (this.isHomePage) return; // Keep home page exclusively focused on Cybergrid theme
        if (document.getElementById("bgSwitcherWidget")) return;

        const widget = document.createElement("div");
        widget.id = "bgSwitcherWidget";
        widget.className = "bg-switcher-widget";
        widget.innerHTML = `
            <div class="bg-switcher-panel" id="bgSwitcherPanel">
                <div class="bg-switcher-header">
                    <i class="bx bx-shield-quarter"></i>
                    <span>Futuristic Backgrounds</span>
                </div>
                <div class="bg-switcher-options">
                    <button class="bg-opt ${this.currentVariant === 'hacker' ? 'active' : ''}" data-bg="hacker" onclick="window.nexusBG.setVariant('hacker')">
                        <i class="bx bx-terminal"></i>
                        <span>Hacker Cyber</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'cybergrid' ? 'active' : ''}" data-bg="cybergrid" onclick="window.nexusBG.setVariant('cybergrid')">
                        <i class="bx bx-grid-alt"></i>
                        <span>Cyber Grid</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'quantumcore' ? 'active' : ''}" data-bg="quantumcore" onclick="window.nexusBG.setVariant('quantumcore')">
                        <i class="bx bx-atom"></i>
                        <span>Quantum Core</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'cyberdna' ? 'active' : ''}" data-bg="cyberdna" onclick="window.nexusBG.setVariant('cyberdna')">
                        <i class="bx bx-dna"></i>
                        <span>Cyber DNA</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'hexshield' ? 'active' : ''}" data-bg="hexshield" onclick="window.nexusBG.setVariant('hexshield')">
                        <i class="bx bx-shield"></i>
                        <span>Hex Shield</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'singularity' ? 'active' : ''}" data-bg="singularity" onclick="window.nexusBG.setVariant('singularity')">
                        <i class="bx bx-aperture"></i>
                        <span>Singularity</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'brain' ? 'active' : ''}" data-bg="brain" onclick="window.nexusBG.setVariant('brain')">
                        <i class="bx bx-brain"></i>
                        <span>3D Brain</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'matrix' ? 'active' : ''}" data-bg="matrix" onclick="window.nexusBG.setVariant('matrix')">
                        <i class="bx bx-code-block"></i>
                        <span>Matrix Rain</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'stars' ? 'active' : ''}" data-bg="stars" onclick="window.nexusBG.setVariant('stars')">
                        <i class="bx bx-rocket"></i>
                        <span>Hyper Warp</span>
                    </button>
                    <button class="bg-opt ${this.currentVariant === 'waves' ? 'active' : ''}" data-bg="waves" onclick="window.nexusBG.setVariant('waves')">
                        <i class="bx bx-water"></i>
                        <span>Quantum Waves</span>
                    </button>
                    <button class="bg-opt" data-bg="random" onclick="window.nexusBG.setVariant('random')">
                        <i class="bx bx-shuffle"></i>
                        <span>Random</span>
                    </button>
                </div>
            </div>
            <button class="bg-switcher-toggle" id="bgSwitcherToggle" onclick="document.getElementById('bgSwitcherWidget').classList.toggle('open')" title="Change Background Animation">
                <i class="bx bx-planet"></i>
                <span class="bg-switcher-badge">SCI-FI</span>
            </button>
        `;

        document.body.appendChild(widget);

        document.addEventListener("click", (e) => {
            if (!widget.contains(e.target)) {
                widget.classList.remove("open");
            }
        });
    }

    updateSwitcherUI() {
        document.querySelectorAll(".bg-opt").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.bg === this.currentVariant);
        });
    }

    triggerShockwave(x, y) {
        this.shocks.push({
            x: x,
            y: y,
            radius: 0,
            maxRadius: Math.min(this.width, this.height) * 0.42,
            speed: 12,
            alpha: 1.0
        });
    }

    init() {
        window.addEventListener("resize", () => this.resize());
        
        window.addEventListener("mousemove", (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
            this.mouse.active = true;
        });

        window.addEventListener("mouseout", () => {
            this.mouse.x = -1000;
            this.mouse.y = -1000;
            this.mouse.active = false;
        });

        window.addEventListener("pointerdown", (e) => {
            this.triggerShockwave(e.clientX, e.clientY);
        });

        window.addEventListener("scroll", () => {
            this.scroll.targetY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            this.scroll.progress = Math.min(1, Math.max(0, this.scroll.targetY / maxScroll));
        }, { passive: true });

        // Observe theme changes (dark/light/cyber) to dynamically refresh particle palettes
        window.addEventListener("themeChanged", () => {
            this.initState();
        });

        try {
            const themeObserver = new MutationObserver(() => {
                this.initState();
            });
            themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-cyber"] });
        } catch(e) {}

        this.resize();
        this.createSwitcherUI();
        this.draw();
    }
}

// Auto-initialize when loaded
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        const canvas = document.getElementById("particleCanvas") || document.getElementById("chatParticles");
        if (canvas) {
            window.nexusBG = new AnimatedBackground(canvas.id);
        }
    });
} else {
    const canvas = document.getElementById("particleCanvas") || document.getElementById("chatParticles");
    if (canvas) {
        window.nexusBG = new AnimatedBackground(canvas.id);
    }
}
