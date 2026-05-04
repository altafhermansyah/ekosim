// ============================================
// THEME TOGGLE
// ============================================
function toggleTheme() {
    const html = document.documentElement;
    const btn = document.getElementById('themeBtn');
    if (html.getAttribute('data-theme') === 'light') {
        html.setAttribute('data-theme', 'dark');
        btn.textContent = '☀️';
    } else {
        html.setAttribute('data-theme', 'light');
        btn.textContent = '🌙';
    }
}

// ============================================
// MOBILE MENU
// ============================================
function toggleMobileMenu() {
    document.getElementById('navLinks').classList.toggle('open');
}

// ============================================
// SCROLL & NAVIGATION
// ============================================
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    document.getElementById('navLinks').classList.remove('open');
}

// Active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section, .game-section, .demo-section, .sources-section');
    const navLinks = document.querySelectorAll('.nav-links a');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(document.getElementById('counterScenarios'), 10);
            animateCounter(document.getElementById('counterConcepts'), 15);
            animateCounter(document.getElementById('quizQuizzes'), 8);
            counterObserver.disconnect();
        }
    });
});

// Fix: use correct ID
const counterObserver2 = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(document.getElementById('counterScenarios'), 10, 1500);
            setTimeout(() => animateCounter(document.getElementById('counterConcepts'), 15, 1500), 300);
            setTimeout(() => animateCounter(document.getElementById('counterQuizzes'), 8, 1500), 600);
            counterObserver2.disconnect();
        }
    });
});

const heroEl = document.getElementById('home');
if (heroEl) counterObserver2.observe(heroEl);

// ============================================
// FADE IN ANIMATION
// ============================================
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ============================================
// TAB SYSTEM
// ============================================
function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    event.target.classList.add('active');
    document.getElementById('tab-' + tabName).classList.add('active');
}

// ============================================
// QUIZ SYSTEM
// ============================================

let currentQuestion = 0;
let quizScore = 0;
let quizAnswered = [];

function initQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    quizAnswered = new Array(quizData.length).fill(null);

    const progressEl = document.getElementById('quizProgress');
    progressEl.innerHTML = '';
    for (let i = 0; i < quizData.length; i++) {
        const dot = document.createElement('div');
        dot.className = 'quiz-dot';
        dot.id = 'quizDot' + i;
        progressEl.appendChild(dot);
    }

    document.getElementById('scoreDisplay').style.display = 'none';
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('restartBtn').style.display = 'none';

    loadQuestion();
}

function loadQuestion() {
    const q = quizData[currentQuestion];
    document.getElementById('quizQuestion').textContent = `Pertanyaan ${currentQuestion + 1}/${quizData.length}: ${q.question}`;

    const optionsEl = document.getElementById('quizOptions');
    optionsEl.innerHTML = '';

    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(idx);

        if (quizAnswered[currentQuestion] !== null) {
            btn.disabled = true;
            if (idx === q.correct) {
                btn.classList.add('correct-answer');
            } else if (idx === quizAnswered[currentQuestion] && idx !== q.correct) {
                btn.classList.add('wrong-answer');
            }
        }

        optionsEl.appendChild(btn);
    });

    const explanationEl = document.getElementById('quizExplanation');
    if (quizAnswered[currentQuestion] !== null) {
        explanationEl.classList.add('show');
        document.getElementById('quizExplanationText').textContent = q.explanation;
    } else {
        explanationEl.classList.remove('show');
    }

    // Update dots
    for (let i = 0; i < quizData.length; i++) {
        const dot = document.getElementById('quizDot' + i);
        dot.className = 'quiz-dot';
        if (i === currentQuestion) dot.classList.add('active');
        if (quizAnswered[i] !== null) {
            dot.classList.add(quizAnswered[i] === quizData[i].correct ? 'correct' : 'wrong');
        }
    }

    // Navigation buttons
    document.getElementById('prevBtn').style.display = currentQuestion > 0 ? 'inline-flex' : 'none';

    if (currentQuestion < quizData.length - 1) {
        document.getElementById('nextBtn').style.display = 'inline-flex';
    } else if (quizAnswered.every(a => a !== null)) {
        document.getElementById('nextBtn').style.display = 'none';
        showQuizScore();
    } else {
        document.getElementById('nextBtn').style.display = 'none';
    }
}

function selectAnswer(idx) {
    if (quizAnswered[currentQuestion] !== null) return;

    quizAnswered[currentQuestion] = idx;
    const q = quizData[currentQuestion];

    if (idx === q.correct) quizScore++;

    const options = document.querySelectorAll('.quiz-option');
    options.forEach((opt, i) => {
        opt.disabled = true;
        if (i === q.correct) opt.classList.add('correct-answer');
        else if (i === idx && i !== q.correct) opt.classList.add('wrong-answer');
    });

    document.getElementById('quizExplanation').classList.add('show');
    document.getElementById('quizExplanationText').textContent = q.explanation;

    // Update dots
    const dot = document.getElementById('quizDot' + currentQuestion);
    dot.classList.add(idx === q.correct ? 'correct' : 'wrong');

    if (currentQuestion < quizData.length - 1) {
        document.getElementById('nextBtn').style.display = 'inline-flex';
    } else {
        showQuizScore();
    }
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showQuizScore() {
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('scoreDisplay').style.display = 'block';
    document.getElementById('finalScore').textContent = `${quizScore}/${quizData.length}`;
    document.getElementById('restartBtn').style.display = 'inline-flex';

    const pct = quizScore / quizData.length;
    let msg = '';
    if (pct === 1) msg = '🌟 Sempurna! Kamu ahli ekonomi!';
    else if (pct >= 0.75) msg = '🎉 Luar biasa! Pemahamanmu sangat baik!';
    else if (pct >= 0.5) msg = '👍 Bagus! Terus belajar untuk meningkat!';
    else msg = '📚 Perlu belajar lagi. Baca materi di atas!';

    document.getElementById('scoreMessage').textContent = msg;
}

function restartQuiz() {
    initQuiz();
}

// ============================================
// SUPPLY & DEMAND CHART
// ============================================
function updateChart() {
    const supply = parseInt(document.getElementById('supplySlider').value);
    const demand = parseInt(document.getElementById('demandSlider').value);
    const basePrice = parseInt(document.getElementById('priceSlider').value);

    document.getElementById('supplyValue').textContent = supply;
    document.getElementById('demandValue').textContent = demand;
    document.getElementById('priceValue').textContent = (basePrice / 1000).toFixed(0) + 'K';

    // Calculate equilibrium
    const eqPrice = basePrice * (demand / supply);
    const eqQty = Math.min(supply, demand);
    const surplus = supply - demand;

    document.getElementById('eqPrice').textContent = 'Rp ' + eqPrice.toLocaleString('id-ID');
    document.getElementById('eqQty').textContent = eqQty;

    const surplusEl = document.getElementById('surplusValue');
    if (surplus > 0) {
        surplusEl.textContent = '+' + surplus + ' (Surplus)';
        surplusEl.style.color = 'var(--accent-green)';
    } else if (surplus < 0) {
        surplusEl.textContent = surplus + ' (Defisit)';
        surplusEl.style.color = 'var(--accent-pink)';
    } else {
        surplusEl.textContent = '0 (Seimbang)';
        surplusEl.style.color = 'var(--primary-border)';
    }

    drawChart(supply, demand, basePrice);
}

function drawChart(supply, demand, basePrice) {
    const canvas = document.getElementById('chartCanvas');
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    const w = rect.width;
    const h = rect.height;
    const pad = 60;

    // Clear
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-secondary').trim();
    ctx.fillRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-border').trim();
    ctx.lineWidth = 0.5;
    ctx.globalAlpha = 0.1;
    for (let i = 0; i < 10; i++) {
        const x = pad + (i / 10) * (w - pad * 2);
        const y = pad + (i / 10) * (h - pad * 2);
        ctx.beginPath();
        ctx.moveTo(x, pad);
        ctx.lineTo(x, h - pad);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(pad, y);
        ctx.lineTo(w - pad, y);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Axes
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-border').trim();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, h - pad);
    ctx.lineTo(w - pad, h - pad);
    ctx.stroke();

    // Labels
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text').trim();
    ctx.font = 'bold 12px "Space Mono", monospace';
    ctx.fillText('Harga', 10, pad - 10);
    ctx.fillText('Jumlah', w - pad + 10, h - pad + 20);

    // Draw Demand Curve (downward sloping)
    ctx.strokeStyle = '#00B4D8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const demandPoints = [];
    for (let q = 0; q <= 100; q++) {
        const p = (demand / 100) * (basePrice / 1000) * (1 - q / 120) * 100;
        const x = pad + (q / 100) * (w - pad * 2);
        const y = (h - pad) - (p / 100) * (h - pad * 2);
        if (y >= pad && y <= h - pad) {
            demandPoints.push({ x, y });
        }
    }
    if (demandPoints.length > 1) {
        ctx.moveTo(demandPoints[0].x, demandPoints[0].y);
        for (let i = 1; i < demandPoints.length; i++) {
            ctx.lineTo(demandPoints[i].x, demandPoints[i].y);
        }
    }
    ctx.stroke();

    // Demand label
    ctx.fillStyle = '#00B4D8';
    ctx.font = 'bold 14px "Space Mono", monospace';
    if (demandPoints.length > 0) {
        const lastP = demandPoints[demandPoints.length - 1];
        ctx.fillText('D', lastP.x + 5, lastP.y - 5);
    }

    // Draw Supply Curve (upward sloping)
    ctx.strokeStyle = '#FF006E';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const supplyPoints = [];
    for (let q = 0; q <= 100; q++) {
        const p = (supply / 100) * (basePrice / 1000) * (q / 100) * 80;
        const x = pad + (q / 100) * (w - pad * 2);
        const y = (h - pad) - (p / 100) * (h - pad * 2);
        if (y >= pad && y <= h - pad) {
            supplyPoints.push({ x, y });
        }
    }
    if (supplyPoints.length > 1) {
        ctx.moveTo(supplyPoints[0].x, supplyPoints[0].y);
        for (let i = 1; i < supplyPoints.length; i++) {
            ctx.lineTo(supplyPoints[i].x, supplyPoints[i].y);
        }
    }
    ctx.stroke();

    // Supply label
    ctx.fillStyle = '#FF006E';
    if (supplyPoints.length > 0) {
        const lastS = supplyPoints[supplyPoints.length - 1];
        ctx.fillText('S', lastS.x + 5, lastS.y + 15);
    }

    // Find equilibrium point (intersection)
    let eqX = pad + (w - pad * 2) * 0.5;
    let eqY = (h - pad) * 0.5;

    // Simple intersection approximation
    const supplySlope = (supply / 100) * (basePrice / 1000) * 80 / 100;
    const demandSlope = -(demand / 100) * (basePrice / 1000) / 120 * 100;
    const supplyIntercept = 0;
    const demandIntercept = (demand / 100) * (basePrice / 1000);

    if (demandSlope !== supplySlope) {
        const eqQ = (demandIntercept - supplyIntercept) / (supplySlope - demandSlope);
        eqX = pad + (eqQ / 100) * (w - pad * 2);
        const eqP = supplySlope * eqQ;
        eqY = (h - pad) - (eqP / 100) * (h - pad * 2);
    }

    // Equilibrium point
    ctx.fillStyle = '#FFD600';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-border').trim();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(eqX, eqY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Dashed lines to axes
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--text').trim();
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(eqX, eqY);
    ctx.lineTo(eqX, h - pad);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(eqX, eqY);
    ctx.lineTo(pad, eqY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Equilibrium label
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-border').trim();
    ctx.font = 'bold 11px "Space Mono", monospace';
    ctx.fillText('E', eqX + 12, eqY - 5);
}

// ============================================
// GAME SYSTEM - Toko Kelontong Simulator
// ============================================
let gameState = {
    money: 500000,
    stock: 50,
    rating: 5.0,
    day: 1,
    maxDays: 10,
    demand: 50,
    inflation: 30,
    satisfaction: 70,
    badges: [],
    scenarios: [],
    currentScenario: null,
    gameOver: false
};

const scenarios = [
    {
        day: 1,
        title: "🏪 Hari Pertama: Buka Toko!",
        desc: "Toko kelontongmu baru buka! Kamu punya modal Rp 500.000 dan stok 50 unit. Bagaimana strategimu?",
        choices: [
            { text: "️ Harga rendah (Rp 5.000) - Menarik pelanggan", effect: { money: -20000, stock: -15, rating: 0.3, demand: 20, satisfaction: 15 }, concept: "Strategi penetrasi harga: harga rendah untuk menarik konsumen baru." },
            { text: " Harga premium (Rp 15.000) - Target pasar atas", effect: { money: 50000, stock: -5, rating: -0.2, demand: -10, satisfaction: -5 }, concept: "Skimming price: harga tinggi untuk segmen yang willingness to pay-nya tinggi." },
            { text: "⚖️ Harga normal (Rp 10.000) - Seimbang", effect: { money: 20000, stock: -10, rating: 0.1, demand: 5, satisfaction: 5 }, concept: "Harga keseimbangan: titik di mana supply dan demand bertemu." }
        ]
    },
    {
        day: 2,
        title: "📦 Restock Barang",
        desc: "Stok menipis! Supplier menawarkan barang dengan harga Rp 7.000/unit. Kamu butuh 30 unit. Apa yang kamu lakukan?",
        choices: [
            { text: "📦 Beli 30 unit (modal: Rp 210.000)", effect: { money: -210000, stock: 30, rating: 0.1, demand: 5, satisfaction: 5 }, concept: "Manajemen inventori: menjaga stok optimal untuk memenuhi permintaan." },
            { text: "📦 Beli 15 unit saja (hemat modal)", effect: { money: -105000, stock: 15, rating: -0.3, demand: -5, satisfaction: -10 }, concept: "Trade-off: menghemat biaya tapi risiko kehilangan penjualan." },
            { text: "🔍 Cari supplier lain dulu", effect: { money: 0, stock: -5, rating: 0.2, demand: 0, satisfaction: -5 }, concept: "Diversifikasi supplier: mengurangi ketergantungan dan mencari harga lebih baik." }
        ]
    },
    {
        day: 3,
        title: " Berita: Harga Cabai Naik!",
        desc: "Media melaporkan harga cabai naik 50% karena gagal panen. Ini mempengaruhi daya beli pelangganmu.",
        choices: [
            { text: "📉 Turunkan harga barang lain untuk kompensasi", effect: { money: -30000, stock: -10, rating: 0.5, demand: 15, satisfaction: 15 }, concept: "Cross-subsidy: menggunakan margin satu produk untuk mensubsidi produk lain." },
            { text: "📈 Naikkan harga sedikit (inflasi)", effect: { money: 40000, stock: -8, rating: -0.3, demand: -10, satisfaction: -10 }, concept: "Cost-push inflation: kenaikan biaya produksi mendorong kenaikan harga." },
            { text: "🤝 Tetap harga normal, fokus pelayanan", effect: { money: 10000, stock: -10, rating: 0.3, demand: 5, satisfaction: 10 }, concept: "Loyalitas pelanggan: menjaga harga stabil membangun kepercayaan jangka panjang." }
        ]
    },
    {
        day: 4,
        title: "🏪 Kompetitor Baru Buka!",
        desc: "Toko baru buka di sebelah tokomu dengan harga lebih murah 20%. Pelanggan mulai berkurang.",
        choices: [
            { text: "💥 Perang harga: turunkan harga 25%!", effect: { money: -50000, stock: -15, rating: 0.2, demand: 10, satisfaction: 5 }, concept: "Perang harga: strategi agresif yang bisa merugikan semua pemain (prisoner's dilemma)." },
            { text: "⭐ Tingkatkan kualitas & pelayanan", effect: { money: -20000, stock: -8, rating: 0.8, demand: 5, satisfaction: 15 }, concept: "Diferensiasi produk: bersaing melalui kualitas, bukan harga." },
            { text: "🤝 Ajak kerjasama: bagi pasar", effect: { money: 10000, stock: -10, rating: 0.5, demand: 0, satisfaction: 5 }, concept: "Kolusi terselubung: kerja sama antar pesaing (seringkali ilegal)." }
        ]
    },
    {
        day: 5,
        title: " Festival Pasar Mingguan!",
        desc: "Ada festival di pasar. Banyak pengunjung! Tapi kamu juga perlu persiapan ekstra.",
        choices: [
            { text: " Siapkan promo besar-besaran!", effect: { money: 80000, stock: -25, rating: 0.4, demand: 25, satisfaction: 10 }, concept: "Promosi penjualan: meningkatkan volume penjualan melalui diskon temporer." },
            { text: " Fokus pada margin tinggi", effect: { money: 60000, stock: -12, rating: 0.2, demand: 5, satisfaction: 5 }, concept: "Product mix: mengoptimalkan kombinasi produk untuk profit maksimal." },
            { text: "😴 Santai saja, toh banyak yang jualan", effect: { money: 20000, stock: -8, rating: -0.2, demand: -5, satisfaction: -5 }, concept: "Opportunity cost: biaya peluang dari tidak memanfaatkan momen." }
        ]
    },
    {
        day: 6,
        title: "🌧️ Musim Hujan: Penjualan Turun",
        desc: "Cuaca buruk membuat sepi pembeli. Stok barang mulai menumpuk.",
        choices: [
            { text: "🚚 Jual online / delivery", effect: { money: 30000, stock: -15, rating: 0.5, demand: 10, satisfaction: 10 }, concept: "Diversifikasi saluran: ekspansi ke channel penjualan baru." },
            { text: "📉 Clearance sale: diskon besar", effect: { money: 10000, stock: -20, rating: 0.1, demand: 15, satisfaction: 5 }, concept: "Inventory turnover: mempercepat perputaran stok meski margin turun." },
            { text: "⏳ Tunggu cuaca membaik", effect: { money: -10000, stock: -3, rating: -0.2, demand: -10, satisfaction: -10 }, concept: "Biaya penyimpanan: stok yang menganggur menimbulkan biaya opportunity." }
        ]
    },
    {
        day: 7,
        title: "💳 Pelanggan Minta Kredit!",
        desc: "Pelanggan setia meminta beli barang dengan sistem kredit/bayar nanti.",
        choices: [
            { text: "✅ Oke, sistem kredit 1 minggu", effect: { money: 20000, stock: -10, rating: 0.4, demand: 10, satisfaction: 10 }, concept: "Kredit konsumen: meningkatkan daya beli tapi ada risiko default." },
            { text: "❌ Maaf, cash only", effect: { money: 15000, stock: -8, rating: -0.1, demand: 0, satisfaction: -5 }, concept: "Manajemen risiko: menghindari kredit untuk menjaga cash flow." },
            { text: "🤝 Kredit dengan jaminan", effect: { money: 25000, stock: -10, rating: 0.3, demand: 8, satisfaction: 8 }, concept: "Collateral: jaminan mengurangi risiko kredit macet." }
        ]
    },
    {
        day: 8,
        title: "📊 Evaluasi: Keuangan Menipis!",
        desc: "Uang kas tinggal sedikit. Kamu perlu keputusan strategis untuk bertahan.",
        choices: [
            { text: "🏦 Pinjam ke bank (bunga 5%)", effect: { money: 200000, stock: 0, rating: 0, demand: 5, satisfaction: -5 }, concept: "Leverage keuangan: menggunakan hutang untuk ekspansi, tapi ada biaya bunga." },
            { text: "📦 Jual barang yang tidak laku", effect: { money: 50000, stock: -15, rating: 0.1, demand: 0, satisfaction: 0 }, concept: "Liquidasi aset: menjual inventory yang tidak produktif." },
            { text: "🔄 Negosiasi ulang dengan supplier", effect: { money: 30000, stock: 10, rating: 0.2, demand: 5, satisfaction: 5 }, concept: "Bargaining power: negosiasi harga lebih baik dengan volume pembelian." }
        ]
    },
    {
        day: 9,
        title: "🏆 Pelanggan VIP Datang!",
        desc: "Seorang pelanggan besar ingin order 20 unit sekaligus dengan harga khusus.",
        choices: [
            { text: "💰 Terima dengan diskon 10%", effect: { money: 150000, stock: -20, rating: 0.3, demand: 15, satisfaction: 10 }, concept: "Volume discount: harga lebih rendah untuk pembelian dalam jumlah besar." },
            { text: "💎 Harga normal saja", effect: { money: 180000, stock: -20, rating: 0.1, demand: 5, satisfaction: 0 }, concept: "Price discrimination: men charged harga berbeda untuk segmen berbeda." },
            { text: " Bonus 2 unit gratis", effect: { money: 160000, stock: -22, rating: 0.6, demand: 10, satisfaction: 15 }, concept: "Promosi bonus: meningkatkan perceived value tanpa mengurangi harga." }
        ]
    },
    {
        day: 10,
        title: "🎊 Hari Terakhir: Evaluasi Akhir!",
        desc: "Ini hari terakhir simulasi. Buat keputusan terakhir untuk memaksimalkan hasil!",
        choices: [
            { text: "🎉 Grand sale: habiskan stok!", effect: { money: 100000, stock: -30, rating: 0.5, demand: 20, satisfaction: 15 }, concept: "End-of-period sale: strategi menjual semua inventory di akhir periode." },
            { text: "📊 Fokus profit margin", effect: { money: 80000, stock: -15, rating: 0.2, demand: 5, satisfaction: 5 }, concept: "Profit maximization: mengoptimalkan margin per unit." },
            { text: "🤝 Bagi untung dengan karyawan", effect: { money: 50000, stock: -10, rating: 1.0, demand: 10, satisfaction: 20 }, concept: "Profit sharing: membagikan keuntungan untuk memotivasi dan loyalitas." }
        ]
    }
];

function initGame() {
    gameState = {
        money: 500000,
        stock: 50,
        rating: 5.0,
        day: 1,
        maxDays: 10,
        demand: 50,
        inflation: 30,
        satisfaction: 70,
        badges: [],
        scenarios: scenarios,
        currentScenario: null,
        gameOver: false
    };
    loadScenario();
    updateGameUI();
    drawGameCanvas();
}

function loadScenario() {
    if (gameState.day > gameState.maxDays) {
        endGame();
        return;
    }

    const scenario = gameState.scenarios.find(s => s.day === gameState.day);
    gameState.currentScenario = scenario;

    document.getElementById('scenarioTitle').textContent = scenario.title;
    document.getElementById('scenarioDesc').textContent = scenario.desc;

    const choiceEl = document.getElementById('choiceButtons');
    choiceEl.innerHTML = '';

    scenario.choices.forEach((choice, idx) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.onclick = () => makeChoice(idx);
        choiceEl.appendChild(btn);
    });

    document.getElementById('resultBox').classList.remove('show');
    document.getElementById('conceptText').textContent = 'Pilih salah satu keputusan untuk melihat dampak dan penjelasan konsep ekonominya.';

    updateGameUI();
    drawGameCanvas();
}

function makeChoice(choiceIdx) {
    const scenario = gameState.currentScenario;
    const choice = scenario.choices[choiceIdx];
    const effect = choice.effect;

    // Apply effects
    gameState.money += effect.money;
    gameState.stock += effect.stock;
    gameState.rating = Math.max(0, Math.min(5, gameState.rating + effect.rating));
    gameState.demand = Math.max(0, Math.min(100, gameState.demand + effect.demand));
    gameState.inflation = Math.max(0, Math.min(100, gameState.inflation + Math.abs(effect.money) > 50000 ? 10 : -5));
    gameState.satisfaction = Math.max(0, Math.min(100, gameState.satisfaction + effect.satisfaction));

    // Show result
    const resultBox = document.getElementById('resultBox');
    const isPositive = effect.money >= 0;
    resultBox.className = 'result-box show' + (isPositive ? '' : ' negative');
    document.getElementById('resultTitle').textContent = isPositive ? '✅ Keputusan Bagus!' : '⚠️ Dampak Negatif!';
    document.getElementById('resultDesc').textContent =
        `Uang: ${effect.money >= 0 ? '+' : ''}Rp ${effect.money.toLocaleString('id-ID')} | Stok: ${effect.stock >= 0 ? '+' : ''}${effect.stock} | Rating: ${effect.rating >= 0 ? '+' : ''}${effect.rating}`;

    document.getElementById('conceptText').textContent = '💡 ' + choice.concept;

    // Disable buttons
    document.querySelectorAll('.choice-btn').forEach((btn, i) => {
        btn.disabled = true;
        if (i === choiceIdx) btn.classList.add('selected');
    });

    // Check badges
    if (gameState.money >= 600000 && !gameState.badges.includes('pengusaha')) {
        gameState.badges.push('pengusaha');
        document.getElementById('badge2').classList.remove('locked');
        document.getElementById('badge2').classList.add('earned');
    }
    if (gameState.rating >= 5.5 && !gameState.badges.includes('jenius')) {
        gameState.badges.push('jenius');
        document.getElementById('badge3').classList.remove('locked');
        document.getElementById('badge3').classList.add('earned');
    }
    if (gameState.badges.length === 0 && gameState.day >= 3) {
        gameState.badges.push('pemula');
        document.getElementById('badge1').classList.remove('locked');
        document.getElementById('badge1').classList.add('earned');
    }

    // Next day button
    setTimeout(() => {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'neo-button';
        nextBtn.textContent = gameState.day < gameState.maxDays ? 'Hari Berikutnya →' : '🏆 Lihat Hasil';
        nextBtn.style.marginTop = '16px';
        nextBtn.style.width = '100%';
        nextBtn.style.justifyContent = 'center';
        nextBtn.onclick = () => {
            gameState.day++;
            updateGameUI();
            if (gameState.day > gameState.maxDays) {
                endGame();
            } else {
                loadScenario();
            }
        };
        document.getElementById('choiceButtons').innerHTML = '';
        document.getElementById('choiceButtons').appendChild(nextBtn);
    }, 500);

    updateGameUI();
    drawGameCanvas();
}

function updateGameUI() {
    document.getElementById('gameMoney').textContent = 'Rp ' + gameState.money.toLocaleString('id-ID');
    document.getElementById('gameStock').textContent = gameState.stock;
    document.getElementById('gameRating').textContent = gameState.rating.toFixed(1);
    document.getElementById('gameDay').textContent = gameState.day;

    // Demand bar
    document.getElementById('demandBar').style.width = gameState.demand + '%';
    document.getElementById('demandLevel').textContent = gameState.demand > 70 ? 'Tinggi 🔥' : gameState.demand > 40 ? 'Normal' : 'Rendah 📉';

    // Inflation bar
    document.getElementById('inflationBar').style.width = gameState.inflation + '%';
    document.getElementById('inflationLevel').textContent = gameState.inflation > 60 ? 'Tinggi ️' : gameState.inflation > 30 ? 'Stabil' : 'Deflasi';

    // Satisfaction bar
    document.getElementById('satisfactionBar').style.width = gameState.satisfaction + '%';
    document.getElementById('satisfactionLevel').textContent = gameState.satisfaction > 70 ? 'Puas 😊' : gameState.satisfaction > 40 ? 'Cukup' : 'Kecewa 😞';

    // Progress
    document.getElementById('gameProgress').style.width = ((gameState.day - 1) / gameState.maxDays * 100) + '%';
}

function drawGameCanvas() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    const w = rect.width;
    const h = rect.height;

    // Background
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    ctx.fillRect(0, 0, w, h);

    // Draw shop
    const shopX = w / 2 - 80;
    const shopY = h / 2 - 60;
    const shopW = 160;
    const shopH = 120;

    // Shop body
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-border').trim();
    ctx.lineWidth = 3;

    // Roof
    ctx.beginPath();
    ctx.moveTo(shopX - 20, shopY);
    ctx.lineTo(shopX + shopW / 2, shopY - 40);
    ctx.lineTo(shopX + shopW + 20, shopY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Body
    ctx.fillRect(shopX, shopY, shopW, shopH);
    ctx.strokeRect(shopX, shopY, shopW, shopH);

    // Door
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent-blue').trim();
    ctx.fillRect(shopX + shopW / 2 - 20, shopY + 40, 40, shopH - 40);
    ctx.strokeRect(shopX + shopW / 2 - 20, shopY + 40, 40, shopH - 40);

    // Window
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent-green').trim();
    ctx.fillRect(shopX + 15, shopY + 15, 35, 30);
    ctx.strokeRect(shopX + 15, shopY + 15, 35, 30);
    ctx.fillRect(shopX + shopW - 50, shopY + 15, 35, 30);
    ctx.strokeRect(shopX + shopW - 50, shopY + 15, 35, 30);

    // Sign
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-border').trim();
    ctx.font = 'bold 14px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('TOKO', shopX + shopW / 2, shopY - 15);

    // Customers (based on demand)
    const customerCount = Math.floor(gameState.demand / 15);
    for (let i = 0; i < Math.min(customerCount, 6); i++) {
        const cx = shopX - 30 - i * 25;
        const cy = shopY + shopH - 20;

        // Body
        ctx.fillStyle = ['#FF006E', '#00B4D8', '#06D6A0', '#FFD600', '#8338EC', '#FF6B35'][i % 6];
        ctx.beginPath();
        ctx.arc(cx, cy - 15, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillRect(cx - 6, cy - 7, 12, 18);
        ctx.strokeRect(cx - 6, cy - 7, 12, 18);

        // Legs
        ctx.fillRect(cx - 5, cy + 11, 4, 10);
        ctx.fillRect(cx + 1, cy + 11, 4, 10);
    }

    // Money indicator
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text').trim();
    ctx.font = 'bold 16px "Space Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('💰 Rp ' + gameState.money.toLocaleString('id-ID'), 10, 25);

    // Stock indicator
    ctx.fillText(' ' + gameState.stock + ' unit', 10, 50);

    // Day indicator
    ctx.textAlign = 'right';
    ctx.fillText('📅 Hari ' + gameState.day + '/' + gameState.maxDays, w - 10, 25);
    ctx.fillText('⭐ ' + gameState.rating.toFixed(1), w - 10, 50);
}

function endGame() {
    gameState.gameOver = true;

    const profit = gameState.money - 500000;
    const title = profit > 0 ? '🎉 Selamat, Pemilik Toko!' : '😅 Toko Bangkrut...';
    const message = profit > 100000 ? 'Kamu adalah pengusaha hebat! Keuntungan luar biasa!' :
        profit > 0 ? 'Lumayan! Toko tetap bertahan dengan keuntungan.' :
        'Jangan menyerah! Coba lagi dengan strategi berbeda.';

    document.getElementById('gameOverTitle').textContent = title;
    document.getElementById('gameOverScore').textContent = 'Rp ' + gameState.money.toLocaleString('id-ID');
    document.getElementById('gameOverMessage').textContent = message;

    // Badges
    const badgesEl = document.getElementById('gameOverBadges');
    badgesEl.innerHTML = '';
    const allBadges = [
        { id: 'badge1', emoji: '🌱', title: 'Pemula' },
        { id: 'badge2', emoji: '💼', title: 'Pengusaha' },
        { id: 'badge3', emoji: '🧠', title: 'Jenius' }
    ];

    allBadges.forEach(b => {
        const div = document.createElement('div');
        div.className = 'badge ' + (gameState.badges.includes(b.title.toLowerCase()) ? 'earned' : 'locked');
        div.textContent = b.emoji;
        div.title = b.title;
        badgesEl.appendChild(div);
    });

    document.getElementById('gameOverModal').classList.add('show');
}

function closeModal() {
    document.getElementById('gameOverModal').classList.remove('show');
}

function resetGame() {
    document.getElementById('badge1').className = 'badge locked';
    document.getElementById('badge2').className = 'badge locked';
    document.getElementById('badge3').className = 'badge locked';
    initGame();
}

// ============================================
// INITIALIZATION
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    initGame();
    initQuiz();
    updateChart();

    // Resize handler for canvas
    window.addEventListener('resize', () => {
        drawGameCanvas();
        updateChart();
    });
});
