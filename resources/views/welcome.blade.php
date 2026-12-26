<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f7f8fc">
    <title>Student Task Tracker</title>
    <link rel="stylesheet" href="{{ asset('css/student-tracker.css') }}">
</head>
<body>
    <div class="app-layout">
        <aside class="sidebar" id="sidebar">
            <a class="brand" href="#" data-view-link="dashboard" aria-label="Student Task Tracker, beranda">
                <span class="brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v7H4zM14 4h4.5A1.5 1.5 0 0 1 20 5.5V11h-6zM4 15h6v5H5.5A1.5 1.5 0 0 1 4 18.5zM14 14h6v4.5a1.5 1.5 0 0 1-1.5 1.5H14z"/></svg>
                </span>
                <span class="brand-copy"><strong>campus<span>mate</span></strong><small>STUDENT WORKSPACE</small></span>
            </a>

            <div class="workspace-label">WORKSPACE</div>
            <nav class="main-nav" aria-label="Navigasi utama">
                <button class="nav-link active" data-view-link="dashboard">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="4" rx="1.5"/><rect x="13.5" y="10.5" width="7" height="10" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/></svg>
                    <span>Ringkasan</span>
                </button>
                <button class="nav-link" data-view-link="board">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/></svg>
                    <span>Papan tugas</span><span class="nav-count" id="nav-task-count">0</span>
                </button>
                <button class="nav-link" data-view-link="planner">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
                    <span>Planner kuliah</span>
                </button>
                <button class="nav-link" data-view-link="research">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5M8.5 10.8h4.6M10.8 8.5v4.6"/></svg>
                    <span>Ruang riset</span>
                </button>
            </nav>

            <div class="sidebar-bottom">
                <div class="privacy-card">
                    <span class="privacy-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/></svg>
                    </span>
                    <div><strong>Ruang pribadimu</strong><p>Data tersimpan di browser ini.</p></div>
                </div>
                <div class="profile-row">
                    <span class="avatar">S</span>
                    <span class="profile-copy"><strong>Mahasiswa</strong><small>Workspace pribadi</small></span>
                    <span class="profile-menu" aria-hidden="true">···</span>
                </div>
            </div>
        </aside>

        <main class="main-content">
            <header class="topbar">
                <div class="topbar-left">
                    <button class="icon-button mobile-menu" id="mobile-menu" aria-label="Buka navigasi">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
                    </button>
                    <div class="breadcrumbs"><span>Workspace</span><span class="crumb-separator">/</span><strong id="breadcrumb-title">Ringkasan</strong></div>
                </div>
                <div class="topbar-right">
                    <label class="search-box" for="global-search">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>
                        <input id="global-search" type="search" placeholder="Cari tugas atau mata kuliah..." autocomplete="off">
                        <kbd>/</kbd>
                    </label>
                    <button class="icon-button notification-button" id="today-button" aria-label="Tampilkan tugas hari ini">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>
                        <span class="notification-dot"></span>
                    </button>
                    <span class="avatar top-avatar" aria-label="Profil mahasiswa">S</span>
                </div>
            </header>

            <div class="content-area">
                <section class="page-view active" id="view-dashboard" data-view="dashboard">
                    <div class="page-heading dashboard-heading">
                        <div><p class="eyebrow" id="today-label">WORKSPACE PRIBADI</p><h1>Halo, Mahasiswa <span class="wave">✦</span></h1><p class="heading-subtitle">Sedikit demi sedikit, satu semester jadi lebih ringan.</p></div>
                        <button class="button button-primary" data-action="new-task"><span class="button-plus">+</span> Tambah tugas</button>
                    </div>

                    <section class="welcome-banner">
                        <div class="banner-copy">
                            <span class="banner-kicker"><span class="sparkle">✦</span> RUANG BELAJAR KAMU</span>
                            <h2>Belajar lebih terarah,<br><span>jalani kuliah lebih tenang.</span></h2>
                            <p>Atur tugas, rencana mingguan, dan bahan risetmu dalam satu ruang.</p>
                            <button class="banner-link" data-view-link="board">Lihat papan tugas <span aria-hidden="true">→</span></button>
                        </div>
                        <div class="banner-art" aria-hidden="true">
                            <div class="art-sun"></div><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
                            <div class="art-card art-card-back"><span class="art-check">✓</span><i></i><i></i><i></i></div>
                            <div class="art-card art-card-front"><span class="art-card-label">HARI INI</span><strong>Fokus satu hal.</strong><span class="art-progress"><i></i></span><small>Progres belajarmu <b>terus berjalan</b></small></div>
                            <span class="art-star star-one">✳</span><span class="art-star star-two">✦</span>
                        </div>
                    </section>

                    <div class="section-heading stats-heading"><div><h2>Aktivitasmu</h2><p>Ringkasan semua yang sedang kamu kerjakan.</p></div><span class="updated-label"><span class="live-dot"></span> Diperbarui otomatis</span></div>
                    <section class="stats-grid" aria-label="Ringkasan tugas">
                        <article class="stat-card"><div class="stat-top"><span class="stat-icon lavender"><svg viewBox="0 0 24 24"><path d="M8 4h8M8 3h8v4H8zM6 5H5a2 2 0 0 0-2 2v13h18V7a2 2 0 0 0-2-2h-1M7 12h10M7 16h7"/></svg></span><span class="stat-caption">SEMUA TUGAS</span><span class="stat-more">↗</span></div><div class="stat-value" id="stat-total">0</div><div class="stat-foot">Tugas tercatat di workspace</div></article>
                        <article class="stat-card"><div class="stat-top"><span class="stat-icon coral"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg></span><span class="stat-caption">SEDANG DIKERJAKAN</span><span class="stat-more">↗</span></div><div class="stat-value" id="stat-progress">0</div><div class="stat-foot">Tetap konsisten, kamu bisa!</div></article>
                        <article class="stat-card"><div class="stat-top"><span class="stat-icon mint"><svg viewBox="0 0 24 24"><path d="m5 12 4.3 4.3L19 6.5"/></svg></span><span class="stat-caption">SELESAI</span><span class="stat-more">↗</span></div><div class="stat-value" id="stat-done">0</div><div class="stat-foot"><span class="completion-note" id="completion-note">Satu langkah lebih dekat.</span></div></article>
                        <article class="stat-card"><div class="stat-top"><span class="stat-icon amber"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M16 3v4M8 3v4M3.5 10h17"/></svg></span><span class="stat-caption">TENGGAT MINGGU INI</span><span class="stat-more">↗</span></div><div class="stat-value" id="stat-week">0</div><div class="stat-foot">Tugas belum selesai</div></article>
                    </section>

                    <div class="dashboard-columns">
                        <section class="panel upcoming-panel">
                            <div class="panel-heading"><div><h2>Tenggat terdekat</h2><p>Yang perlu kamu perhatikan selanjutnya.</p></div><button class="text-button" data-view-link="board">Semua tugas <span>→</span></button></div>
                            <div class="upcoming-list" id="upcoming-list"></div>
                        </section>
                        <section class="panel assistant-panel">
                            <div class="assistant-heading"><span class="assistant-icon"><svg viewBox="0 0 24 24"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2zM19 15l1.1 2.9L23 19l-2.9 1.1L19 23l-1.1-2.9L15 19l2.9-1.1z"/></svg></span><div><h2>Teman fokus</h2><p>Saran cerdas dari daftar tugasmu</p></div><span class="assistant-badge">SMART</span></div>
                            <div class="assistant-body" id="assistant-suggestion"></div>
                            <div class="assistant-disclaimer"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg> Saran dibuat dari prioritas dan tenggat tersimpan di perangkatmu.</div>
                        </section>
                    </div>

                    <section class="panel recent-panel"><div class="panel-heading"><div><h2>Baru-baru ini</h2><p>Lanjutkan dari tempat terakhir kamu berhenti.</p></div><button class="text-button" data-view-link="board">Buka papan <span>→</span></button></div><div class="recent-grid" id="recent-list"></div></section>
                    <footer class="app-footer"><span>campusmate <span>·</span> teman kuliahmu</span><span>Data tersimpan secara lokal di browser ini.</span></footer>
                </section>

                <section class="page-view" id="view-board" data-view="board">
                    <div class="page-heading"><div><p class="eyebrow">ATUR DAN SELESAIKAN</p><h1>Papan tugas</h1><p class="heading-subtitle">Pecah pekerjaan besar jadi langkah-langkah kecil.</p></div><button class="button button-primary" data-action="new-task"><span class="button-plus">+</span> Tambah tugas</button></div>
                    <div class="board-toolbar"><div class="board-filters"><span class="board-count" id="board-count">0 tugas</span><label class="select-wrap"><span class="sr-only">Saring mata kuliah</span><select id="course-filter"><option value="">Semua mata kuliah</option></select></label><label class="select-wrap"><span class="sr-only">Urutkan tugas</span><select id="sort-filter"><option value="date">Urutkan: tenggat</option><option value="priority">Urutkan: prioritas</option><option value="created">Urutkan: terbaru</option></select></label></div><span class="drag-hint">Geser kartu untuk mengubah status</span></div>
                    <div class="board-columns" id="board-columns"></div>
                    <footer class="app-footer"><span>Tip: klik status pada kartu atau seret ke kolom lain.</span><span>Semua perubahan disimpan otomatis.</span></footer>
                </section>

                <section class="page-view" id="view-planner" data-view="planner">
                    <div class="page-heading"><div><p class="eyebrow">ATUR RITME BELAJARMU</p><h1>Planner kuliah</h1><p class="heading-subtitle">Lihat beban tugasmu dan rencanakan langkah minggu ini.</p></div><button class="button button-primary" data-action="new-task"><span class="button-plus">+</span> Rencanakan tugas</button></div>
                    <section class="planner-summary"><div class="planner-summary-icon"><svg viewBox="0 0 24 24"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2z"/></svg></div><div><span class="eyebrow">RENCANA MINGGUAN</span><h2 id="planner-headline">Satu minggu, satu langkah pada satu waktu.</h2><p id="planner-subtitle">Tugas dengan tenggat akan muncul di kalender mingguanmu.</p></div><button class="button button-light" id="weekly-plan-button">Buat saran fokus <span>→</span></button></section>
                    <div class="calendar-toolbar"><div><span class="calendar-month" id="calendar-month"></span><span class="calendar-range" id="calendar-range"></span></div><div class="calendar-controls"><button class="icon-button" id="week-prev" aria-label="Minggu sebelumnya">‹</button><button class="button button-outline" id="week-today">Minggu ini</button><button class="icon-button" id="week-next" aria-label="Minggu berikutnya">›</button></div></div>
                    <section class="week-grid" id="week-grid" aria-label="Kalender mingguan"></section>
                    <div class="planner-note"><span>✦</span><p>Jadwal ini mengikuti tenggat yang kamu tentukan. Atur ulang tugas kapan saja dari papan tugas.</p></div>
                </section>

                <section class="page-view" id="view-research" data-view="research">
                    <div class="page-heading"><div><p class="eyebrow">CATAT, TELUSURI, PAHAMI</p><h1>Ruang riset</h1><p class="heading-subtitle">Simpan pertanyaan, tautan, dan temuan untuk tugas kuliahmu.</p></div><button class="button button-primary" data-action="new-research"><span class="button-plus">+</span> Catat sumber</button></div>
                    <section class="research-hero"><div><span class="research-kicker"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg> MULAI DARI RASA INGIN TAHU</span><h2>Punya pertanyaan untuk ditelusuri?</h2><p>Tulis topikmu, lalu cari sumber terbuka. Simpan tautan dan catatan agar mudah dicek kembali.</p><form class="research-search" id="web-search-form"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg><input id="web-search-input" type="search" placeholder="Contoh: dampak AI generatif pada pendidikan" required><button class="button button-primary" type="submit">Cari di web <span>↗</span></button></form><small>Pencarian akan dibuka di tab baru. Periksa sumber sebelum menggunakan informasinya.</small></div><div class="research-illustration" aria-hidden="true"><div class="research-orbit"></div><div class="research-paper"><span>R</span><i></i><i></i><i></i><b>⌕</b></div><span class="research-spark spark-a">✦</span><span class="research-spark spark-b">✧</span></div></section>
                    <div class="section-heading research-heading"><div><h2>Sumber & catatanmu</h2><p>Bangun kumpulan referensi yang bisa kamu verifikasi.</p></div><span class="source-counter" id="research-count">0 SUMBER</span></div>
                    <div class="research-grid" id="research-grid"></div>
                    <div class="research-guidance"><span class="guidance-icon">i</span><div><strong>Riset yang baik dimulai dari sumber yang bisa diperiksa.</strong><p>Catat penulis atau penerbit, tanggal, dan bagian yang kamu kutip. Asisten ini menyimpan catatanmu, bukan membuat klaim atau memverifikasi sumber secara otomatis.</p></div></div>
                </section>
            </div>
        </main>
    </div>

    <div class="modal-backdrop" id="task-modal" aria-hidden="true">
        <section class="modal" role="dialog" aria-modal="true" aria-labelledby="task-modal-title">
            <div class="modal-heading"><div><span class="eyebrow">WORKSPACE KULIAH</span><h2 id="task-modal-title">Tambah tugas</h2></div><button class="icon-button" data-action="close-modal" aria-label="Tutup">×</button></div>
            <form id="task-form">
                <input type="hidden" name="id">
                <label class="form-field"><span>Nama tugas <b>*</b></span><input name="title" maxlength="100" placeholder="Contoh: Buat rangkuman materi" required></label>
                <div class="form-row"><label class="form-field"><span>Mata kuliah</span><input name="course" maxlength="50" placeholder="Contoh: Kalkulus"></label><label class="form-field"><span>Tenggat <b>*</b></span><input name="dueDate" type="date" required></label></div>
                <div class="form-row"><label class="form-field"><span>Prioritas</span><select name="priority"><option value="medium">Sedang</option><option value="high">Tinggi</option><option value="low">Rendah</option></select></label><label class="form-field"><span>Status</span><select name="status"><option value="todo">Belum dimulai</option><option value="progress">Sedang dikerjakan</option><option value="done">Selesai</option></select></label></div>
                <label class="form-field"><span>Catatan <small>(opsional)</small></span><textarea name="description" rows="3" maxlength="500" placeholder="Tambahkan detail atau langkah kecil berikutnya..."></textarea></label>
                <div class="modal-actions"><button class="button button-outline" type="button" data-action="close-modal">Batal</button><button class="button button-primary" type="submit" id="task-submit">Simpan tugas</button></div>
            </form>
        </section>
    </div>

    <div class="modal-backdrop" id="research-modal" aria-hidden="true">
        <section class="modal" role="dialog" aria-modal="true" aria-labelledby="research-modal-title">
            <div class="modal-heading"><div><span class="eyebrow">RUANG RISET</span><h2 id="research-modal-title">Catat sumber</h2></div><button class="icon-button" data-action="close-modal" aria-label="Tutup">×</button></div>
            <form id="research-form">
                <input type="hidden" name="id">
                <label class="form-field"><span>Judul atau nama sumber <b>*</b></span><input name="title" maxlength="120" placeholder="Judul artikel, jurnal, atau situs" required></label>
                <label class="form-field"><span>Tautan sumber <small>(opsional)</small></span><input name="url" type="url" maxlength="500" placeholder="https://..."></label>
                <div class="form-row"><label class="form-field"><span>Topik / mata kuliah</span><input name="topic" maxlength="50" placeholder="Contoh: Teknologi pendidikan"></label><label class="form-field"><span>Tanggal dicatat</span><input name="createdDate" type="date"></label></div>
                <label class="form-field"><span>Temuan dan catatanmu</span><textarea name="notes" rows="4" maxlength="1000" placeholder="Ringkas temuan dengan kata-katamu sendiri. Catat juga bagian yang perlu diverifikasi."></textarea></label>
                <div class="modal-actions"><button class="button button-outline" type="button" data-action="close-modal">Batal</button><button class="button button-primary" type="submit">Simpan catatan</button></div>
            </form>
        </section>
    </div>

    <div class="toast-region" id="toast-region" aria-live="polite"></div>
    <script src="{{ asset('js/student-tracker.js') }}" defer></script>
</body>
</html>
