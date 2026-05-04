<!DOCTYPE html>
<html lang="id" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EkoSim - Simulasi Ekonomi Interaktif</title>
    <link rel="stylesheet" href="{{ asset('style.css') }}">
</head>
<body>

<!-- Navbar -->
<nav class="navbar">
    <div class="nav-brand">
        <span>📊</span> EkoSim
    </div>
    <button class="mobile-menu-btn" onclick="toggleMobileMenu()">☰</button>
    <ul class="nav-links" id="navLinks">
        <li><a href="#home" class="active" onclick="scrollToSection('home')">Beranda</a></li>
        <li><a href="#game" onclick="scrollToSection('game')"> Simulasi</a></li>
        <li><a href="#demo" onclick="scrollToSection('demo')">📈 Demo</a></li>
        <li><a href="#learn" onclick="scrollToSection('learn')">📚 Materi</a></li>
        <li><a href="#quiz" onclick="scrollToSection('quiz')"> Kuis</a></li>
        <li><a href="#sources" onclick="scrollToSection('sources')">📖 Sumber</a></li>
    </ul>
    <button class="theme-toggle" onclick="toggleTheme()" id="themeBtn">🌙</button>
</nav>

<!-- Hero Section -->
<section class="hero" id="home">
    <div class="floating-element float-1">📈 GDP +3.2%</div>
    <div class="floating-element float-2">💰 Inflasi 2.1%</div>
    <div class="floating-element float-3"> Supply = Demand</div>

    <div class="hero-container">
        <div class="hero-content">
            <h1>
                Belajar <span class="highlight">Ekonomi</span><br>
                Lewat Simulasi<br>
                Interaktif 🎮
            </h1>
            <p>
                Eksplorasi konsep ekonomi melalui pengalaman langsung. Atur harga, kelola pasar, dan pahami bagaimana keputusan ekonomimu berdampak pada dunia.
            </p>
            <div class="hero-buttons">
                <button class="neo-button" onclick="scrollToSection('game')">
                    🎮 Mulai Simulasi
                </button>
                <button class="neo-button neo-button-secondary" onclick="scrollToSection('learn')">
                    📚 Pelajari Materi
                </button>
            </div>
            <div class="hero-stats">
                <div class="stat-item">
                    <div class="stat-number" id="counterScenarios">0</div>
                    <div class="stat-label">Skenario</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" id="counterConcepts">0</div>
                    <div class="stat-label">Konsep</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" id="counterQuizzes">0</div>
                    <div class="stat-label">Kuis</div>
                </div>
            </div>
        </div>
        <div class="hero-visual">
            <div class="hero-illustration">
                <img src="https://image.qwenlm.ai/public_source/6a1cb97f-5ca0-4f84-b3d4-ef1660c72cd6/199b25667-042e-4380-a6c0-10587726d222.png" alt="Ekonomi Simulasi">
            </div>
        </div>
    </div>
</section>

<!-- Game Section -->
<section class="game-section" id="game">
    <div class="game-container">
        <div class="section-header">
            <div class="section-tag">🎮 SIMULASI INTERAKTIF</div>
            <h2 class="section-title">Toko Kelontong Simulator</h2>
            <p class="section-desc">Kelola tokomu! Atur harga, tangani krisis, dan maksimalkan keuntungan. Pelajari ekonomi mikro dalam aksi.</p>
        </div>

        <div class="game-wrapper">
            <div class="game-header">
                <h3>🏪 Toko Kelontong</h3>
                <div class="game-stats-bar">
                    <div class="game-stat">💰 Uang: <span id="gameMoney">Rp 500.000</span></div>
                    <div class="game-stat">📦 Stok: <span id="gameStock">50</span></div>
                    <div class="game-stat">⭐ Rating: <span id="gameRating">5.0</span></div>
                    <div class="game-stat">📅 Hari: <span id="gameDay">1</span>/10</div>
                </div>
            </div>

            <div class="game-body">
                <div class="game-canvas-area">
                    <div class="game-visual">
                        <canvas id="gameCanvas"></canvas>
                    </div>

                    <div class="scenario-card" id="scenarioCard">
                        <h4>📋 <span id="scenarioTitle">Selamat datang, Pemilik Toko!</span></h4>
                        <p id="scenarioDesc">Kamu baru saja membuka toko kelontong di tengah pasar. Modal awal: Rp 500.000. Stok barang: 50 unit. Tentukan strategimu!</p>
                    </div>

                    <div class="choice-buttons" id="choiceButtons">
                        <!-- Dynamic choices -->
                    </div>

                    <div class="result-box" id="resultBox">
                        <h4 id="resultTitle"></h4>
                        <p id="resultDesc"></p>
                    </div>

                    <div class="progress-bar" style="margin-top: 16px;">
                        <div class="progress-fill" id="gameProgress" style="width: 0%"></div>
                    </div>
                </div>

                <div class="game-sidebar">
                    <div class="scenario-card">
                        <h4>💡 Konsep Ekonomi</h4>
                        <p id="conceptText">Tekan pilihan untuk melihat penjelasan konsep ekonomi yang terkait dengan setiap keputusan.</p>
                    </div>

                    <div class="scenario-card">
                        <h4>📊 Indikator Ekonomi</h4>
                        <div style="margin-top: 8px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                                <span>Permintaan</span>
                                <span id="demandLevel">Normal</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" id="demandBar" style="width: 50%; background: var(--accent-blue);"></div>
                            </div>
                        </div>
                        <div style="margin-top: 12px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                                <span>Inflasi</span>
                                <span id="inflationLevel">Stabil</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" id="inflationBar" style="width: 30%; background: var(--accent-pink);"></div>
                            </div>
                        </div>
                        <div style="margin-top: 12px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                                <span>Kepuasan</span>
                                <span id="satisfactionLevel">Baik</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" id="satisfactionBar" style="width: 70%; background: var(--accent-green);"></div>
                            </div>
                        </div>
                    </div>

                    <div class="scenario-card">
                        <h4>🏆 Pencapaian</h4>
                        <div class="badge-container" id="badgeContainer">
                            <div class="badge locked" id="badge1" title="Pemula">🌱</div>
                            <div class="badge locked" id="badge2" title="Pengusaha">💼</div>
                            <div class="badge locked" id="badge3" title="Jenius">🧠</div>
                        </div>
                    </div>

                    <button class="neo-button neo-button-green" onclick="resetGame()" style="width: 100%; justify-content: center;">
                         Ulangi Game
                    </button>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Supply & Demand Demo -->
<section class="demo-section" id="demo">
    <div class="demo-container">
        <div class="section-header">
            <div class="section-tag">📈 DEMO INTERAKTIF</div>
            <h2 class="section-title">Kurva Supply & Demand</h2>
            <p class="section-desc">Geser slider untuk melihat bagaimana perubahan supply dan demand mempengaruhi harga keseimbangan pasar.</p>
        </div>

        <div class="supply-demand-demo">
            <div class="demo-controls">
                <div class="control-group">
                    <label>📦 Supply (Penawaran)</label>
                    <div class="slider-container">
                        <input type="range" min="10" max="100" value="50" id="supplySlider" oninput="updateChart()">
                        <span class="slider-value" id="supplyValue">50</span>
                    </div>
                </div>
                <div class="control-group">
                    <label>🛒 Demand (Permintaan)</label>
                    <div class="slider-container">
                        <input type="range" min="10" max="100" value="50" id="demandSlider" oninput="updateChart()">
                        <span class="slider-value" id="demandValue">50</span>
                    </div>
                </div>
                <div class="control-group">
                    <label>🏷️ Harga Dasar</label>
                    <div class="slider-container">
                        <input type="range" min="1000" max="100000" value="25000" step="1000" id="priceSlider" oninput="updateChart()">
                        <span class="slider-value" id="priceValue">25K</span>
                    </div>
                </div>
            </div>

            <div class="chart-container">
                <canvas id="chartCanvas" class="chart-canvas"></canvas>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-top: 24px;">
                <div class="neo-card" style="text-align: center; background: var(--accent-blue); color: white;">
                    <div style="font-size: 1.5rem; font-weight: 700; font-family: 'Space Mono', monospace;" id="eqPrice">Rp 25.000</div>
                    <div style="font-size: 0.85rem; opacity: 0.9;">Harga Keseimbangan</div>
                </div>
                <div class="neo-card" style="text-align: center; background: var(--accent-green); color: var(--primary-border);">
                    <div style="font-size: 1.5rem; font-weight: 700; font-family: 'Space Mono', monospace;" id="eqQty">50</div>
                    <div style="font-size: 0.85rem; opacity: 0.9;">Jumlah Keseimbangan</div>
                </div>
                <div class="neo-card" style="text-align: center; background: var(--primary); color: var(--primary-border);">
                    <div style="font-size: 1.5rem; font-weight: 700; font-family: 'Space Mono', monospace;" id="surplusValue">0</div>
                    <div style="font-size: 0.85rem; opacity: 0.9;">Surplus / Defisit</div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Learning Section -->
<section class="section" id="learn">
    <div class="section-header">
        <div class="section-tag">📚 MATERI PEMBELAJARAN</div>
        <h2 class="section-title">Konsep Ekonomi Dasar</h2>
        <p class="section-desc">Pelajari konsep-konsep fundamental dalam ekonomi melalui materi yang disusun secara interaktif.</p>
    </div>

    <div class="tabs" id="learnTabs">
        <button class="tab-btn active" onclick="switchTab('mikro')">🏪 Ekonomi Mikro</button>
        <button class="tab-btn" onclick="switchTab('makro')">🌍 Ekonomi Makro</button>
        <button class="tab-btn" onclick="switchTab('pasar')">📈 Pasar & Harga</button>
        <button class="tab-btn" onclick="switchTab('kasus')">📰 Studi Kasus</button>
    </div>

    <div class="tab-content active" id="tab-mikro">
        <div class="material-block">
            <h4> Ekonomi Mikro: Dasar-Dasar</h4>
            <p>Ekonomi mikro mempelajari perilaku individu dan perusahaan dalam membuat keputusan mengenai alokasi sumber daya yang langka serta interaksi di pasar tertentu.</p>
            <ul>
                <li><strong>Teori Permintaan (Demand):</strong> Hubungan antara harga suatu barang dengan jumlah yang diminta. Hukum permintaan menyatakan bahwa jika harga naik, jumlah yang diminta turun (ceteris paribus).</li>
                <li><strong>Teori Penawaran (Supply):</strong> Hubungan antara harga dengan jumlah yang ditawarkan produsen. Hukum penawaran: harga naik → penawaran naik.</li>
                <li><strong>Harga Keseimbangan:</strong> Titik di mana kurva supply dan demand bertemu. Pada titik ini, jumlah yang diminta sama dengan jumlah yang ditawarkan.</li>
                <li><strong>Elastisitas:</strong> Mengukur seberapa responsif permintaan atau penawaran terhadap perubahan harga. Elastisitas harga permintaan = (%ΔQd) / (%ΔP).</li>
            </ul>
        </div>

        <div class="material-block">
            <h4> Struktur Pasar</h4>
            <ul>
                <li><strong>Persaingan Sempurna:</strong> Banyak penjual & pembeli, produk homogen, informasi sempurna. Contoh: pasar beras tradisional.</li>
                <li><strong>Monopoli:</strong> Satu penjual menguasai pasar. Contoh: PLN untuk listrik di Indonesia.</li>
                <li><strong>Oligopoli:</strong> Beberapa perusahaan besar mendominasi. Contoh: industri telekomunikasi (Telkomsel, Indosat, XL).</li>
                <li><strong>Persaingan Monopolistik:</strong> Banyak penjual dengan produk terdiferensiasi. Contoh: restoran, toko pakaian.</li>
            </ul>
        </div>

        <div class="case-study">
            <h5> Studi Kasus: Harga Cabai di Indonesia</h5>
            <p>Pada 2024, harga cabai merah di Indonesia sempat melonjak hingga Rp 120.000/kg akibat gagal panen (supply shock). Ini menunjukkan bagaimana gangguan pada supply dapat menyebabkan lonjakan harga yang signifikan, sesuai dengan hukum permintaan dan penawaran.</p>
        </div>
    </div>

    <div class="tab-content" id="tab-makro">
        <div class="material-block">
            <h4>🌍 Ekonomi Makro: Gambaran Besar</h4>
            <p>Ekonomi makro mempelajari perekonomian secara keseluruhan, termasuk pertumbuhan ekonomi, inflasi, pengangguran, dan kebijakan fiskal serta moneter.</p>
            <ul>
                <li><strong>PDB (Produk Domestik Bruto):</strong> Nilai total semua barang dan jasa yang diproduksi dalam suatu negara dalam periode tertentu. Indonesia: ~Rp 17.000 triliun (2023).</li>
                <li><strong>Inflasi:</strong> Kenaikan harga umum secara terus-menerus. Bank Indonesia menargetkan inflasi 2-4%. Inflasi tinggi mengurangi daya beli masyarakat.</li>
                <li><strong>Pengangguran:</strong> Tingkat pengangguran Indonesia sekitar 5.3% (2023). Pengangguran friksional, struktural, dan siklikal adalah jenis utama.</li>
                <li><strong>Kebijakan Fiskal:</strong> Penggunaan pengeluaran pemerintah dan perpajakan untuk mempengaruhi ekonomi.</li>
                <li><strong>Kebijakan Moneter:</strong> Pengendalian jumlah uang beredar oleh bank sentral melalui suku bunga dan operasi pasar terbuka.</li>
            </ul>
        </div>

        <div class="case-study">
            <h5>📌 Studi Kasus: Krisis Ekonomi 1998 di Indonesia</h5>
            <p>Krisis moneter Asia 1997-1998 menyebabkan rupiah jatuh dari Rp 2.500 menjadi Rp 16.000 per USD. Inflasi mencapai 77.6%, dan PDB kontraksi 13.1%. Krisis ini menunjukkan pentingnya stabilitas makroekonomi dan kebijakan moneter yang tepat.</p>
        </div>
    </div>

    <div class="tab-content" id="tab-pasar">
        <div class="material-block">
            <h4>📈 Mekanisme Pasar & Penentuan Harga</h4>
            <p>Pasar adalah tempat bertemunya penjual dan pembeli. Harga terbentuk melalui interaksi supply dan demand.</p>
            <ul>
                <li><strong>Mekanisme Harga:</strong> Ketika demand > supply → harga naik → produsen menambah supply → harga stabil.</li>
                <li><strong>Faktor yang Mempengaruhi Demand:</strong> Harga barang itu sendiri, pendapatan konsumen, harga barang substitusi/komplementer, selera, ekspektasi.</li>
                <li><strong>Faktor yang Mempengaruhi Supply:</strong> Harga barang, biaya produksi, teknologi, jumlah produsen, kebijakan pemerintah.</li>
                <li><strong>Surplus Konsumen:</strong> Selisih antara yang konsumen bersedia bayar dengan harga pasar aktual.</li>
                <li><strong>Surplus Produsen:</strong> Selisih antara harga pasar dengan biaya minimum yang produsen terima.</li>
            </ul>
        </div>

        <div class="case-study">
            <h5>📌 Studi Kasus: Pasar E-Commerce di Indonesia</h5>
            <p>Dengan lebih dari 200 juta pengguna internet, pasar e-commerce Indonesia tumbuh pesat. Tokopedia, Shopee, dan Bukalapak berkompetisi dalam oligopoli, menggunakan strategi harga dan promosi untuk menarik konsumen. Ini menunjukkan evolusi mekanisme pasar di era digital.</p>
        </div>
    </div>

    <div class="tab-content" id="tab-kasus">
        <div class="material-block">
            <h4>📰 Studi Kasus Ekonomi Indonesia</h4>
            <p>Berbagai peristiwa ekonomi nyata yang menunjukkan penerapan teori ekonomi dalam kehidupan sehari-hari.</p>
        </div>

        <div class="material-block">
            <h4>🏭 Subsidi BBM dan Dampaknya</h4>
            <p>Pemerintah Indonesia menghabiskan ratusan triliun rupiah untuk subsidi BBM. Ketika harga minyak dunia naik, beban subsidi meningkat. Keputusan menaikkan harga BBM memiliki trade-off antara APBN dan daya beli masyarakat.</p>
            <ul>
                <li>Subsid BBM 2022: ~Rp 502 triliun</li>
                <li>Dampak kenaikan harga: inflasi jangka pendek, namun APBN lebih sehat</li>
                <li>Alternatif: subsidi tepat sasaran untuk masyarakat miskin</li>
            </ul>
        </div>

        <div class="material-block">
            <h4>🌾 Ketahanan Pangan Nasional</h4>
            <p>Indonesia masih mengimpor beras, gandum, dan kedelai. Ketergantungan impor menunjukkan kerentanan supply chain pangan. Konsep autarki vs perdagangan internasional menjadi relevan.</p>
            <ul>
                <li>Impor beras 2023: ~2 juta ton</li>
                <li>Swasembada pangan: target vs realita</li>
                <li>Peran teknologi pertanian dalam meningkatkan produktivitas</li>
            </ul>
        </div>

        <div class="case-study">
            <h5> Studi Kasus: Program Kartu Prakerja</h5>
            <p>Kartu Prakerja adalah program bantuan sosial yang memberikan pelatihan dan insentif keuangan kepada pencari kerja. Program ini menunjukkan aplikasi kebijakan fiskal ekspansif untuk mengatasi pengangguran struktural pasca-pandemi, dengan alokasi anggaran triliunan rupiah.</p>
        </div>
    </div>
</section>

<!-- Quiz Section -->
<section class="quiz-section" id="quiz">
    <div class="section-header">
        <div class="section-tag">❓ KUIS INTERAKTIF</div>
        <h2 class="section-title">Uji Pemahamanmu!</h2>
        <p class="section-desc">Jawab pertanyaan tentang ekonomi untuk menguji pemahaman konsep yang telah kamu pelajari.</p>
    </div>

    <div class="quiz-card">
        <div class="quiz-progress" id="quizProgress">
            <!-- Dynamic dots -->
        </div>

        <div id="quizContent">
            <div class="quiz-question" id="quizQuestion"></div>
            <div class="quiz-options" id="quizOptions"></div>
            <div class="quiz-explanation" id="quizExplanation">
                <strong>💡 Penjelasan:</strong>
                <p id="quizExplanationText"></p>
            </div>
        </div>

        <div class="quiz-nav">
            <button class="neo-button neo-button-pink" onclick="prevQuestion()" id="prevBtn" style="display: none;">← Sebelumnya</button>
            <button class="neo-button" onclick="nextQuestion()" id="nextBtn" style="display: none;">Selanjutnya →</button>
            <button class="neo-button neo-button-green" onclick="restartQuiz()" id="restartBtn" style="display: none;">🔄 Ulangi Kuis</button>
        </div>

        <div class="score-display" id="scoreDisplay" style="display: none;">
            <h2>🏆 Kuis Selesai!</h2>
            <p style="font-size: 1.1rem; margin-bottom: 12px;">Skor kamu:</p>
            <div class="score-value" id="finalScore">0/0</div>
            <p id="scoreMessage" style="margin-top: 12px; color: var(--text-secondary);"></p>
        </div>
    </div>
</section>

<!-- Sources Section -->
<section class="sources-section" id="sources">
    <div class="sources-container">
        <div class="section-header">
            <div class="section-tag">📖 SUMBER REFERENSI</div>
            <h2 class="section-title">Sumber & Referensi</h2>
            <p class="section-desc">Semua materi yang disajikan dalam website ini bersumber dari referensi terpercaya.</p>
        </div>

        <div class="sources-grid">
            <div class="source-card">
                <span class="source-type">📚 Buku Teks</span>
                <h4>Prinsip-Prinsip Ekonomi</h4>
                <p>Mankiw, N.G. (2020). "Principles of Economics" (9th ed.). Cengage Learning. Buku ekonomi paling banyak digunakan di universitas dunia.</p>
                <a href="https://www.cengage.com/c/principles-of-economics-9e-mankiw/9780357038314/" target="_blank">Kunjungi →</a>
            </div>
            <div class="source-card">
                <span class="source-type">📚 Buku Teks</span>
                <h4>Ekonomi Mikro & Makro Indonesia</h4>
                <p>Sukirno, Sadono. (2016). "Makroekonomi: Teori Pengantar" (Edisi Ketiga). Rajawali Pers. Referensi utama ekonomi makro Indonesia.</p>
            </div>
            <div class="source-card">
                <span class="source-type">🌐 Website Resmi</span>
                <h4>Bank Indonesia</h4>
                <p>Data inflasi, kebijakan moneter, dan statistik ekonomi Indonesia. Sumber primer untuk data makroekonomi nasional.</p>
                <a href="https://www.bi.go.id" target="_blank">bi.go.id →</a>
            </div>
            <div class="source-card">
                <span class="source-type">🌐 Website Resmi</span>
                <h4>Badan Pusat Statistik (BPS)</h4>
                <p>Data PDB, tingkat pengangguran, dan indikator ekonomi resmi Indonesia. Sumber data statistik nasional terpercaya.</p>
                <a href="https://www.bps.go.id" target="_blank">bps.go.id →</a>
            </div>
            <div class="source-card">
                <span class="source-type">🎓 Interaktif</span>
                <h4>The Evolution of Trust (Nicky Case)</h4>
                <p>Simulasi interaktif tentang teori permainan dan kepercayaan. Inspirasi untuk desain gamifikasi pembelajaran ekonomi.</p>
                <a href="https://ncase.me/trust/" target="_blank">ncase.me/trust →</a>
            </div>
            <div class="source-card">
                <span class="source-type"> Interaktif</span>
                <h4>Climate Game (IgIt)</h4>
                <p>Permainan interaktif tentang ekonomi lingkungan dan perubahan iklim. Referensi desain UI/UX game edukasi.</p>
                <a href="https://ig.It.com/climate-game/" target="_blank">Kunjungi →</a>
            </div>
            <div class="source-card">
                <span class="source-type">📰 Artikel</span>
                <h4>Kementerian Perekonomian RI</h4>
                <p>Data dan analisis kebijakan ekonomi Indonesia, termasuk program bantuan sosial dan stimulus ekonomi.</p>
                <a href="https://www.ekonomi.go.id" target="_blank">ekonomi.go.id →</a>
            </div>
            <div class="source-card">
                <span class="source-type">📰 Artikel</span>
                <h4>World Bank - Indonesia</h4>
                <p>Laporan ekonomi Indonesia dari perspektif global, termasuk proyeksi pertumbuhan dan analisis kebijakan.</p>
                <a href="https://www.worldbank.org/en/country/indonesia" target="_blank">worldbank.org →</a>
            </div>
        </div>
    </div>
</section>

<!-- Footer -->
<footer class="footer">
    <div class="footer-content">
        <h3>📊 EkoSim</h3>
        <p>Simulasi Ekonomi Interaktif untuk Pembelajaran yang Menyenangkan</p>
        <p style="margin-top: 8px;">Dibuat untuk Lomba Website Edukasi 2026</p>
        <div class="footer-links">
            <a href="#home">Beranda</a>
            <a href="#game">Simulasi</a>
            <a href="#demo">Demo</a>
            <a href="#learn">Materi</a>
            <a href="#quiz">Kuis</a>
            <a href="#sources">Sumber</a>
        </div>
        <p style="margin-top: 24px; font-size: 0.8rem; opacity: 0.5;">© 2026 EkoSim. Semua materi bersumber dari referensi yang tercantum.</p>
    </div>
</footer>

<!-- Game Over Modal -->
<div class="modal-overlay" id="gameOverModal">
    <div class="modal">
        <div class="modal-header">
            <h3>🏆 Game Selesai!</h3>
            <button class="modal-close" onclick="closeModal()">✕</button>
        </div>
        <div class="game-over-screen">
            <h2 id="gameOverTitle">Selamat!</h2>
            <div class="score-display">
                <div class="score-value" id="gameOverScore">Rp 0</div>
                <p style="font-size: 0.9rem; color: var(--text-secondary);">Total Keuntungan</p>
            </div>
            <div class="badge-container" id="gameOverBadges"></div>
            <p id="gameOverMessage" style="color: var(--text-secondary); margin-bottom: 20px;"></p>
            <button class="neo-button neo-button-green" onclick="closeModal(); resetGame();" style="justify-content: center; margin: 0 auto;">
                🔄 Main Lagi
            </button>
        </div>
    </div>
</div>

</body>
<script>
    const quizData = @json($quizData);
</script>
<script src="{{ asset('script.js') }}"></script>
</html>
