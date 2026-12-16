document.addEventListener('DOMContentLoaded', () => {
  const appLayout = document.getElementById('app-layout');
  const toggleSidebarBtn = document.getElementById('toggle-sidebar');
  const appView = document.getElementById('app-view');
  const headerSub = document.getElementById('header-sub');
  const headerTitle = document.getElementById('header-title');
  const navLinks = document.querySelectorAll('[data-page]');
  
  // Elemen Modal / Bottom Sheet
  const fabButton = document.getElementById('fab-action');
  const sheetOverlay = document.getElementById('sheet-overlay');
  const closeSheetBtn = document.getElementById('close-sheet');
  const quickForm = document.getElementById('quick-form');

  // 1. LOGIKA TUTUP / BUKA SIDEBAR (DESKTOP)
  if (toggleSidebarBtn && appLayout) {
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isCollapsed) {
      appLayout.classList.add('sidebar-collapsed');
    }

    toggleSidebarBtn.addEventListener('click', () => {
      appLayout.classList.toggle('sidebar-collapsed');
      const collapsedState = appLayout.classList.contains('sidebar-collapsed');
      localStorage.setItem('sidebarCollapsed', collapsedState);
    });
  }

  // 2. TEMPLATE HALAMAN (SPA Views)
  const pages = {
    beranda: {
      sub: 'Selamat Datang kembali,',
      title: 'Budi Santoso',
      content: `
        <section class="hero-section">
          <div class="primary-card">
            <div class="card-top">
              <span class="card-label">Ringkasan Aktivitas Bulan Ini</span>
              <i class="ph ph-shield-check card-icon"></i>
            </div>
            <h2 class="card-value">48 Laporan</h2>
            <div class="card-footer">
              <span>Status: Aktif</span>
              <span>Update: Hari ini</span>
            </div>
          </div>
        </section>

        <section class="quick-actions">
          <h3 class="section-title">Akses Cepat</h3>
          <div class="action-grid">
            <button type="button" class="action-item" onclick="openBottomSheet()">
              <div class="action-icon blue"><i class="ph-fill ph-plus-circle"></i></div>
              <span>Input Data</span>
            </button>
            <button type="button" class="action-item" onclick="navigateTo('laporan')">
              <div class="action-icon green"><i class="ph-fill ph-file-pdf"></i></div>
              <span>Cetak PDF</span>
            </button>
            <button type="button" class="action-item" onclick="navigateTo('laporan')">
              <div class="action-icon orange"><i class="ph-fill ph-arrows-left-right"></i></div>
              <span>Konversi CSV</span>
            </button>
            <button type="button" class="action-item" onclick="navigateTo('jadwal')">
              <div class="action-icon purple"><i class="ph-fill ph-clock-counter-clockwise"></i></div>
              <span>Riwayat</span>
            </button>
          </div>
        </section>

        <section class="recent-list">
          <div class="section-header">
            <h3 class="section-title">Aktivitas Terbaru</h3>
            <a href="#laporan" class="see-all" onclick="navigateTo('laporan'); return false;">Lihat Semua</a>
          </div>
          <div class="list-container">
            <div class="list-item">
              <div class="item-icon"><i class="ph ph-check-circle"></i></div>
              <div class="item-info">
                <h4>Rekap Data Mingguan</h4>
                <p>17 Des 2026 • 09:30 WIB</p>
              </div>
              <span class="item-status success">Selesai</span>
            </div>
          </div>
        </section>
      `
    },

    laporan: {
      sub: 'Manajemen Dokumen',
      title: 'Daftar Laporan',
      content: `
        <section class="recent-list" style="margin-top: 20px;">
          <div class="section-header">
            <h3 class="section-title">Semua Laporan Bulan Ini</h3>
            <button type="button" class="see-all" onclick="openBottomSheet()" style="background:none; border:none; cursor:pointer;">+ Tambah</button>
          </div>
          <div class="list-container">
            <div class="list-item">
              <div class="item-icon"><i class="ph ph-file-pdf"></i></div>
              <div class="item-info">
                <h4>Laporan Kehadiran Desember</h4>
                <p>Format PDF • Siap Unduh</p>
              </div>
              <span class="item-status success">Tersedia</span>
            </div>
            <div class="list-item">
              <div class="item-icon"><i class="ph ph-file-csv"></i></div>
              <div class="item-info">
                <h4>Data Mentah CSV</h4>
                <p>48 Baris Data</p>
              </div>
              <span class="item-status success">Tersedia</span>
            </div>
          </div>
        </section>
      `
    },

        jadwal: {
      sub: 'Agenda & Kegiatan',
      title: 'Jadwal Aktivitas',
      content: `
        <section class="recent-list" style="margin-top: 20px;">
          <div class="section-header">
            <h3 class="section-title">Agenda Mendatang</h3>
          </div>
          <div class="list-container">
            <div class="list-item">
              <div class="item-icon"><i class="ph ph-calendar-check"></i></div>
              <div class="item-info">
                <h4>Evaluasi Bulanan Tim</h4>
                <p>20 Des 2026 • 10:00 WIB</p>
              </div>
              <span class="item-status success">Terjadwal</span>
            </div>
          </div>
        </section>
      `
    },

    profil: {
      sub: 'Pengaturan Akun',
      title: 'Profil Pengguna',
      content: `
        <section class="recent-list" style="margin-top: 20px;">
          <div class="list-container">
            <div class="list-item">
              <div class="item-icon"><i class="ph ph-user-circle"></i></div>
              <div class="item-info">
                <h4>Budi Santoso</h4>
                <p>Administrator Sistem</p>
              </div>
            </div>
            <div class="list-item" style="cursor: pointer;" onclick="alert('Fitur keluar sesi')">
              <div class="item-icon" style="color: #ef4444; background: #fef2f2;"><i class="ph ph-sign-out"></i></div>
              <div class="item-info">
                <h4 style="color: #ef4444;">Keluar dari Aplikasi</h4>
                <p>Akhiri sesi login saat ini</p>
              </div>
            </div>
          </div>
        </section>
      `
    }
  };

  // 3. FUNGSI RENDER HALAMAN (SPA)
  window.navigateTo = function(pageName) {
    const page = pages[pageName] || pages.beranda;

    headerSub.textContent = page.sub;
    headerTitle.textContent = page.title;
    appView.innerHTML = page.content;

    navLinks.forEach(link => {
      if (link.dataset.page === pageName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 4. EVENT LISTENER NAVIGASI
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPage = link.dataset.page;
      window.location.hash = targetPage;
      navigateTo(targetPage);
    });
  });

  // 5. LOGIKA BUKA / TUTUP MODAL & BOTTOM SHEET
  window.openBottomSheet = function() {
    if (sheetOverlay) sheetOverlay.classList.add('active');
  };

  window.closeBottomSheet = function() {
    if (sheetOverlay) sheetOverlay.classList.remove('active');
  };

  if (fabButton) {
    fabButton.addEventListener('click', openBottomSheet);
  }

  if (closeSheetBtn) {
    closeSheetBtn.addEventListener('click', closeBottomSheet);
  }

  if (sheetOverlay) {
    sheetOverlay.addEventListener('click', (e) => {
      if (e.target === sheetOverlay) {
        closeBottomSheet();
      }
    });
  }

  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const judul = document.getElementById('input-judul').value;
      const kategori = document.getElementById('input-kategori').value;

      alert(`Berhasil menyimpan:\n"${judul}" ke kategori ${kategori}`);
      quickForm.reset();
      closeBottomSheet();
    });
  }

  // 6. MUAT HALAMAN AWAL
  const initialPage = window.location.hash.replace('#', '') || 'beranda';
  navigateTo(initialPage);
});
