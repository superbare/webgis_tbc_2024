/* ==========================================================================
   Atlas Spasial TBC Kota Semarang 2024 - Main Application Logic (app.js)
   100% Static Hosting Compatible (InfinityFree / GitHub Pages / Local)
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Verified Primary Datasets (BPS 2025 & Dinkes Kota Semarang 2024 Tabel 56) */
  var DISTRICTS_2024 = [
    { OBJECTID: 3352, KODE_BPS: "33.74.01", NAMOBJ: "Mijen", LUAS_KM2: 56.52, POP_2024: 93088, KEPADATAN: 1646.90, JML_PKM: 2, TERDUGA_TB: 1630, KASUS_L: 63, KASUS_P: 46, KASUS_TBC: 109, KASUS_ANAK: 53, CNR_100K: 117.09, POS_RATE: 6.69, KLASTER_ID: 3, KLASTER_LABEL: "Kerawanan Tinggi" },
    { OBJECTID: 3350, KODE_BPS: "33.74.02", NAMOBJ: "Gunungpati", LUAS_KM2: 58.27, POP_2024: 101577, KEPADATAN: 1743.16, JML_PKM: 2, TERDUGA_TB: 1986, KASUS_L: 43, KASUS_P: 38, KASUS_TBC: 81, KASUS_ANAK: 23, CNR_100K: 79.74, POS_RATE: 4.08, KLASTER_ID: 1, KLASTER_LABEL: "Kerawanan Rendah" },
    { OBJECTID: 3349, KODE_BPS: "33.74.03", NAMOBJ: "Banyumanik", LUAS_KM2: 29.74, POP_2024: 143746, KEPADATAN: 4833.05, JML_PKM: 4, TERDUGA_TB: 3085, KASUS_L: 61, KASUS_P: 48, KASUS_TBC: 109, KASUS_ANAK: 41, CNR_100K: 75.83, POS_RATE: 3.53, KLASTER_ID: 1, KLASTER_LABEL: "Kerawanan Rendah" },
    { OBJECTID: 3347, KODE_BPS: "33.74.04", NAMOBJ: "Gajahmungkur", LUAS_KM2: 9.34, POP_2024: 56334, KEPADATAN: 6029.02, JML_PKM: 1, TERDUGA_TB: 978, KASUS_L: 24, KASUS_P: 25, KASUS_TBC: 49, KASUS_ANAK: 23, CNR_100K: 86.98, POS_RATE: 5.01, KLASTER_ID: 1, KLASTER_LABEL: "Kerawanan Rendah" },
    { OBJECTID: 3345, KODE_BPS: "33.74.05", NAMOBJ: "Semarang Selatan", LUAS_KM2: 5.95, POP_2024: 62018, KEPADATAN: 10429.66, JML_PKM: 2, TERDUGA_TB: 1192, KASUS_L: 29, KASUS_P: 34, KASUS_TBC: 63, KASUS_ANAK: 13, CNR_100K: 101.58, POS_RATE: 5.29, KLASTER_ID: 2, KLASTER_LABEL: "Kerawanan Sedang" },
    { OBJECTID: 3346, KODE_BPS: "33.74.06", NAMOBJ: "Candisari", LUAS_KM2: 6.40, POP_2024: 75442, KEPADATAN: 11793.19, JML_PKM: 2, TERDUGA_TB: 1244, KASUS_L: 32, KASUS_P: 38, KASUS_TBC: 70, KASUS_ANAK: 11, CNR_100K: 92.79, POS_RATE: 5.63, KLASTER_ID: 2, KLASTER_LABEL: "Kerawanan Sedang" },
    { OBJECTID: 3348, KODE_BPS: "33.74.07", NAMOBJ: "Tembalang", LUAS_KM2: 39.47, POP_2024: 201821, KEPADATAN: 5113.34, JML_PKM: 3, TERDUGA_TB: 4014, KASUS_L: 62, KASUS_P: 61, KASUS_TBC: 123, KASUS_ANAK: 28, CNR_100K: 60.95, POS_RATE: 3.06, KLASTER_ID: 1, KLASTER_LABEL: "Kerawanan Rendah" },
    { OBJECTID: 3344, KODE_BPS: "33.74.08", NAMOBJ: "Pedurungan", LUAS_KM2: 21.11, POP_2024: 197468, KEPADATAN: 9354.39, JML_PKM: 3, TERDUGA_TB: 3058, KASUS_L: 75, KASUS_P: 53, KASUS_TBC: 128, KASUS_ANAK: 28, CNR_100K: 64.82, POS_RATE: 4.19, KLASTER_ID: 2, KLASTER_LABEL: "Kerawanan Sedang" },
    { OBJECTID: 3343, KODE_BPS: "33.74.09", NAMOBJ: "Genuk", LUAS_KM2: 25.98, POP_2024: 137356, KEPADATAN: 5287.18, JML_PKM: 2, TERDUGA_TB: 2185, KASUS_L: 58, KASUS_P: 45, KASUS_TBC: 103, KASUS_ANAK: 31, CNR_100K: 74.99, POS_RATE: 4.71, KLASTER_ID: 1, KLASTER_LABEL: "Kerawanan Rendah" },
    { OBJECTID: 3342, KODE_BPS: "33.74.10", NAMOBJ: "Gayamsari", LUAS_KM2: 6.22, POP_2024: 70388, KEPADATAN: 11316.56, JML_PKM: 1, TERDUGA_TB: 1052, KASUS_L: 34, KASUS_P: 17, KASUS_TBC: 51, KASUS_ANAK: 10, CNR_100K: 72.46, POS_RATE: 4.85, KLASTER_ID: 2, KLASTER_LABEL: "Kerawanan Sedang" },
    { OBJECTID: 3341, KODE_BPS: "33.74.11", NAMOBJ: "Semarang Timur", LUAS_KM2: 5.42, POP_2024: 66475, KEPADATAN: 12260.54, JML_PKM: 3, TERDUGA_TB: 1737, KASUS_L: 66, KASUS_P: 74, KASUS_TBC: 140, KASUS_ANAK: 65, CNR_100K: 210.61, POS_RATE: 8.06, KLASTER_ID: 3, KLASTER_LABEL: "Kerawanan Tinggi" },
    { OBJECTID: 3340, KODE_BPS: "33.74.12", NAMOBJ: "Semarang Utara", LUAS_KM2: 11.39, POP_2024: 117865, KEPADATAN: 10345.67, JML_PKM: 2, TERDUGA_TB: 2389, KASUS_L: 52, KASUS_P: 41, KASUS_TBC: 93, KASUS_ANAK: 15, CNR_100K: 78.90, POS_RATE: 3.89, KLASTER_ID: 2, KLASTER_LABEL: "Kerawanan Sedang" },
    { OBJECTID: 3339, KODE_BPS: "33.74.13", NAMOBJ: "Semarang Tengah", LUAS_KM2: 5.17, POP_2024: 55208, KEPADATAN: 10671.14, JML_PKM: 2, TERDUGA_TB: 1137, KASUS_L: 37, KASUS_P: 34, KASUS_TBC: 71, KASUS_ANAK: 12, CNR_100K: 128.60, POS_RATE: 6.24, KLASTER_ID: 2, KLASTER_LABEL: "Kerawanan Sedang" },
    { OBJECTID: 3351, KODE_BPS: "33.74.14", NAMOBJ: "Semarang Barat", LUAS_KM2: 21.68, POP_2024: 149327, KEPADATAN: 6888.85, JML_PKM: 5, TERDUGA_TB: 4212, KASUS_L: 77, KASUS_P: 84, KASUS_TBC: 161, KASUS_ANAK: 48, CNR_100K: 107.82, POS_RATE: 3.82, KLASTER_ID: 1, KLASTER_LABEL: "Kerawanan Rendah" },
    { OBJECTID: 3354, KODE_BPS: "33.74.15", NAMOBJ: "Tugu", LUAS_KM2: 28.13, POP_2024: 34092, KEPADATAN: 1212.15, JML_PKM: 2, TERDUGA_TB: 848, KASUS_L: 24, KASUS_P: 28, KASUS_TBC: 52, KASUS_ANAK: 10, CNR_100K: 152.53, POS_RATE: 6.13, KLASTER_ID: 3, KLASTER_LABEL: "Kerawanan Tinggi" },
    { OBJECTID: 3353, KODE_BPS: "33.74.16", NAMOBJ: "Ngaliyan", LUAS_KM2: 42.99, POP_2024: 146628, KEPADATAN: 3410.93, JML_PKM: 3, TERDUGA_TB: 3266, KASUS_L: 46, KASUS_P: 42, KASUS_TBC: 88, KASUS_ANAK: 19, CNR_100K: 60.02, POS_RATE: 2.69, KLASTER_ID: 1, KLASTER_LABEL: "Kerawanan Rendah" }
  ];

  var RAW_TABEL56 = [
    { NO: 1, KEC: "Semarang Tengah", UNIT: "Poncol", JENIS: "Puskesmas", TERDUGA: 662, L: 24, P: 24, TOTAL: 48, ANAK: 10 },
    { NO: 2, KEC: "Semarang Tengah", UNIT: "Miroto", JENIS: "Puskesmas", TERDUGA: 475, L: 13, P: 10, TOTAL: 23, ANAK: 2 },
    { NO: 3, KEC: "Semarang Utara", UNIT: "Bandarharjo", JENIS: "Puskesmas", TERDUGA: 1105, L: 31, P: 27, TOTAL: 58, ANAK: 2 },
    { NO: 4, KEC: "Semarang Utara", UNIT: "Bulu Lor", JENIS: "Puskesmas", TERDUGA: 1284, L: 21, P: 14, TOTAL: 35, ANAK: 13 },
    { NO: 5, KEC: "Semarang Timur", UNIT: "Halmahera", JENIS: "Puskesmas", TERDUGA: 627, L: 13, P: 16, TOTAL: 29, ANAK: 6 },
    { NO: 6, KEC: "Semarang Timur", UNIT: "Bugangan", JENIS: "Puskesmas", TERDUGA: 521, L: 28, P: 24, TOTAL: 52, ANAK: 34 },
    { NO: 7, KEC: "Semarang Timur", UNIT: "Karangdoro", JENIS: "Puskesmas", TERDUGA: 589, L: 25, P: 34, TOTAL: 59, ANAK: 25 },
    { NO: 8, KEC: "Semarang Selatan", UNIT: "Pandanaran", JENIS: "Puskesmas", TERDUGA: 681, L: 19, P: 17, TOTAL: 36, ANAK: 5 },
    { NO: 9, KEC: "Semarang Selatan", UNIT: "Lamper Tengah", JENIS: "Puskesmas", TERDUGA: 511, L: 10, P: 17, TOTAL: 27, ANAK: 8 },
    { NO: 10, KEC: "Semarang Barat", UNIT: "Karangayu", JENIS: "Puskesmas", TERDUGA: 683, L: 12, P: 10, TOTAL: 22, ANAK: 4 },
    { NO: 11, KEC: "Semarang Barat", UNIT: "Lebdosari", JENIS: "Puskesmas", TERDUGA: 717, L: 14, P: 20, TOTAL: 34, ANAK: 4 },
    { NO: 12, KEC: "Semarang Barat", UNIT: "Manyaran", JENIS: "Puskesmas", TERDUGA: 1486, L: 21, P: 20, TOTAL: 41, ANAK: 15 },
    { NO: 13, KEC: "Semarang Barat", UNIT: "Krobokan", JENIS: "Puskesmas", TERDUGA: 649, L: 16, P: 14, TOTAL: 30, ANAK: 6 },
    { NO: 14, KEC: "Semarang Barat", UNIT: "Ngemplak Simongan", JENIS: "Puskesmas", TERDUGA: 677, L: 14, P: 20, TOTAL: 34, ANAK: 19 },
    { NO: 15, KEC: "Gayamsari", UNIT: "Gayamsari", JENIS: "Puskesmas", TERDUGA: 1052, L: 34, P: 17, TOTAL: 51, ANAK: 10 },
    { NO: 16, KEC: "Candisari", UNIT: "Candilama", JENIS: "Puskesmas", TERDUGA: 640, L: 12, P: 17, TOTAL: 29, ANAK: 2 },
    { NO: 17, KEC: "Candisari", UNIT: "Kagok", JENIS: "Puskesmas", TERDUGA: 604, L: 20, P: 21, TOTAL: 41, ANAK: 9 },
    { NO: 18, KEC: "Gajahmungkur", UNIT: "Pegandan", JENIS: "Puskesmas", TERDUGA: 978, L: 24, P: 25, TOTAL: 49, ANAK: 23 },
    { NO: 19, KEC: "Genuk", UNIT: "Genuk", JENIS: "Puskesmas", TERDUGA: 766, L: 19, P: 16, TOTAL: 35, ANAK: 12 },
    { NO: 20, KEC: "Genuk", UNIT: "Bangetayu", JENIS: "Puskesmas", TERDUGA: 1419, L: 39, P: 29, TOTAL: 68, ANAK: 19 },
    { NO: 21, KEC: "Pedurungan", UNIT: "Tlogosari Kulon", JENIS: "Puskesmas", TERDUGA: 1531, L: 33, P: 26, TOTAL: 59, ANAK: 9 },
    { NO: 22, KEC: "Pedurungan", UNIT: "Tlogosari Wetan", JENIS: "Puskesmas", TERDUGA: 1109, L: 33, P: 18, TOTAL: 51, ANAK: 11 },
    { NO: 23, KEC: "Pedurungan", UNIT: "Plamongan Sari", JENIS: "Puskesmas", TERDUGA: 418, L: 9, P: 9, TOTAL: 18, ANAK: 8 },
    { NO: 24, KEC: "Tembalang", UNIT: "Kedungmundu", JENIS: "Puskesmas", TERDUGA: 1765, L: 46, P: 37, TOTAL: 83, ANAK: 11 },
    { NO: 25, KEC: "Tembalang", UNIT: "Rowosari", JENIS: "Puskesmas", TERDUGA: 1235, L: 14, P: 16, TOTAL: 30, ANAK: 10 },
    { NO: 26, KEC: "Tembalang", UNIT: "Bulusan", JENIS: "Puskesmas", TERDUGA: 1014, L: 2, P: 8, TOTAL: 10, ANAK: 7 },
    { NO: 27, KEC: "Banyumanik", UNIT: "Ngesrep", JENIS: "Puskesmas", TERDUGA: 825, L: 16, P: 14, TOTAL: 30, ANAK: 7 },
    { NO: 28, KEC: "Banyumanik", UNIT: "Padangsari", JENIS: "Puskesmas", TERDUGA: 598, L: 18, P: 11, TOTAL: 29, ANAK: 10 },
    { NO: 29, KEC: "Banyumanik", UNIT: "Srondol", JENIS: "Puskesmas", TERDUGA: 999, L: 16, P: 12, TOTAL: 28, ANAK: 10 },
    { NO: 30, KEC: "Banyumanik", UNIT: "Pudak Payung", JENIS: "Puskesmas", TERDUGA: 663, L: 11, P: 11, TOTAL: 22, ANAK: 14 },
    { NO: 31, KEC: "Gunungpati", UNIT: "Gunungpati", JENIS: "Puskesmas", TERDUGA: 1265, L: 14, P: 14, TOTAL: 28, ANAK: 3 },
    { NO: 32, KEC: "Gunungpati", UNIT: "Sekaran", JENIS: "Puskesmas", TERDUGA: 721, L: 29, P: 24, TOTAL: 53, ANAK: 20 },
    { NO: 33, KEC: "Mijen", UNIT: "Mijen", JENIS: "Puskesmas", TERDUGA: 1304, L: 53, P: 37, TOTAL: 90, ANAK: 46 },
    { NO: 34, KEC: "Mijen", UNIT: "Karangmalang", JENIS: "Puskesmas", TERDUGA: 326, L: 10, P: 9, TOTAL: 19, ANAK: 7 },
    { NO: 35, KEC: "Ngaliyan", UNIT: "Tambakaji", JENIS: "Puskesmas", TERDUGA: 1286, L: 10, P: 12, TOTAL: 22, ANAK: 10 },
    { NO: 36, KEC: "Ngaliyan", UNIT: "Purwoyoso", JENIS: "Puskesmas", TERDUGA: 785, L: 20, P: 15, TOTAL: 35, ANAK: 8 },
    { NO: 37, KEC: "Ngaliyan", UNIT: "Ngaliyan", JENIS: "Puskesmas", TERDUGA: 1195, L: 16, P: 15, TOTAL: 31, ANAK: 1 },
    { NO: 38, KEC: "Tugu", UNIT: "Mangkang", JENIS: "Puskesmas", TERDUGA: 418, L: 18, P: 13, TOTAL: 31, ANAK: 6 },
    { NO: 39, KEC: "Tugu", UNIT: "Karanganyar", JENIS: "Puskesmas", TERDUGA: 430, L: 6, P: 15, TOTAL: 21, ANAK: 4 },
    { NO: 40, KEC: "Non-Kecamatan (Kota)", UNIT: "Rumah Sakit Pemerintah", JENIS: "Fasyankes Lain", TERDUGA: 6044, L: 1406, P: 1103, TOTAL: 2509, ANAK: 600 },
    { NO: 41, KEC: "Non-Kecamatan (Kota)", UNIT: "Rumah Sakit Swasta", JENIS: "Fasyankes Lain", TERDUGA: 4413, L: 1163, P: 962, TOTAL: 2125, ANAK: 571 },
    { NO: 42, KEC: "Non-Kecamatan (Kota)", UNIT: "BBKPM/BKPM/BP4", JENIS: "Fasyankes Lain", TERDUGA: 1500, L: 289, P: 257, TOTAL: 546, ANAK: 273 },
    { NO: 43, KEC: "Non-Kecamatan (Kota)", UNIT: "Klinik", JENIS: "Fasyankes Lain", TERDUGA: 922, L: 64, P: 52, TOTAL: 116, ANAK: 5 },
    { NO: 44, KEC: "Non-Kecamatan (Kota)", UNIT: "Dokter Praktik Mandiri", JENIS: "Fasyankes Lain", TERDUGA: 175, L: 6, P: 9, TOTAL: 15, ANAK: 3 },
    { NO: 45, KEC: "Non-Kecamatan (Kota)", UNIT: "Lapas/Rutan", JENIS: "Fasyankes Lain", TERDUGA: 101, L: 3, P: 0, TOTAL: 3, ANAK: 0 }
  ];

  var CORR_STATS = {
    CNR_100K: {
      label: "CNR TBC (per 100.000 jiwa)",
      unit: "/100.000",
      pearson_r: "+0,1828",
      pearson_p: "0,4981",
      spearman_rho: "+0,1559",
      spearman_p: "0,5643",
      verdict: "Positif sangat lemah, tidak signifikan (p > 0,05)"
    },
    POS_RATE: {
      label: "Positivity Rate TBC (%)",
      unit: "%",
      pearson_r: "+0,2813",
      pearson_p: "0,2912",
      spearman_rho: "+0,3206",
      spearman_p: "0,2260",
      verdict: "Positif lemah, tidak signifikan (p > 0,05)"
    },
    KASUS_TBC: {
      label: "Kasus Absolut Puskesmas",
      unit: "kasus",
      pearson_r: "+0,0071",
      pearson_p: "0,9793",
      spearman_rho: "-0,0338",
      spearman_p: "0,9010",
      verdict: "Tidak berkorelasi linier (p > 0,05)"
    }
  };

  function fmt(num, dec) {
    return Number(num).toLocaleString("id-ID", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 2. Theme Toggle (Light Editorial Parchment / Dark Editorial Peat) */
  var htmlEl = document.documentElement;
  var themeToggleBtn = document.getElementById("themeToggle");
  var themeToggleLabel = document.getElementById("themeToggleLabel");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    var isDark = theme === "dark";
    themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeToggleBtn.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    themeToggleLabel.textContent = isDark ? "Mode Terang" : "Mode Gelap";
    try {
      localStorage.setItem("webgis_tbc_theme", theme);
    } catch (e) {
      /* storage restricted */
    }
    renderScatterPlot();
    renderMiniAtlasMaps();
  }

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("webgis_tbc_theme");
  } catch (e) {
    savedTheme = null;
  }
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  themeToggleBtn.addEventListener("click", function () {
    var next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* 3. Mobile Navigation Drawer & Scroll Spy */
  var menuToggle = document.getElementById("menuToggle");
  var mobileDrawer = document.getElementById("mobileNavDrawer");

  function closeMobileMenu(returnFocus) {
    if (mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) menuToggle.focus();
  }

  menuToggle.addEventListener("click", function () {
    var willOpen = mobileDrawer.hidden;
    mobileDrawer.hidden = !willOpen;
    menuToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  mobileDrawer.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      closeMobileMenu(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !mobileDrawer.hidden) {
      closeMobileMenu(true);
    }
  });

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".desktop-nav a"));
  var sectionEls = navLinks.map(function (a) {
    var id = a.getAttribute("href").slice(1);
    return document.getElementById(id);
  }).filter(Boolean);

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (a) {
            if (a.getAttribute("href") === "#" + id) {
              a.setAttribute("aria-current", "true");
            } else {
              a.removeAttribute("aria-current");
            }
          });
        }
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 });
    sectionEls.forEach(function (sec) { spy.observe(sec); });
  }

  /* 4. Hero Mini Choropleth Previews (Real Shapefile Geometry) */
  function renderMiniAtlasMaps() {
    var geo = window.SEMARANG_TBC_2024;
    if (!geo || !geo.features) return;

    var minLon = 999, maxLon = -999, minLat = 999, maxLat = -999;
    geo.features.forEach(function (f) {
      var coords = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
      coords.forEach(function (poly) {
        poly[0].forEach(function (pt) {
          if (pt[0] < minLon) minLon = pt[0];
          if (pt[0] > maxLon) maxLon = pt[0];
          if (pt[1] < minLat) minLat = pt[1];
          if (pt[1] > maxLat) maxLat = pt[1];
        });
      });
    });

    var w = 280, h = 175, pad = 10;
    var scaleX = (w - 2 * pad) / (maxLon - minLon);
    var scaleY = (h - 2 * pad) / (maxLat - minLat);
    var sc = Math.min(scaleX, scaleY);
    var offX = (w - (maxLon - minLon) * sc) / 2;
    var offY = (h - (maxLat - minLat) * sc) / 2;

    function proj(pt) {
      var x = offX + (pt[0] - minLon) * sc;
      var y = h - (offY + (pt[1] - minLat) * sc);
      return x.toFixed(1) + "," + y.toFixed(1);
    }

    var strokeCol = htmlEl.getAttribute("data-theme") === "dark" ? "#181A16" : "#22251F";
    var specs = [
      { id: "miniMapCnr", field: "CNR_100K", breaks: [60.02, 64.82, 92.79, 117.09, 152.53, 210.61], colors: ["#F7EBD9", "#EBC898", "#DC945B", "#BE5732", "#7F2315"] },
      { id: "miniMapKep", field: "KEPADATAN", breaks: [1212.15, 1743.16, 5287.18, 6888.85, 10671.14, 12260.54], colors: ["#EAF1E8", "#C1D7C0", "#84B290", "#457E60", "#1B4331"] },
      { id: "miniMapPos", field: "POS_RATE", breaks: [2.69, 3.06, 4.19, 5.63, 6.69, 8.06], colors: ["#F6EFE0", "#E6CA90", "#CE984F", "#A85E28", "#6E3012"] }
    ];

    specs.forEach(function (sp) {
      var holder = document.getElementById(sp.id);
      if (!holder) return;
      var paths = "";
      geo.features.forEach(function (f) {
        var v = f.properties[sp.field];
        var col = v <= sp.breaks[1] ? sp.colors[0]
          : v <= sp.breaks[2] ? sp.colors[1]
          : v <= sp.breaks[3] ? sp.colors[2]
          : v <= sp.breaks[4] ? sp.colors[3] : sp.colors[4];
        var polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
        var dStr = "";
        polys.forEach(function (poly) {
          var ring = poly[0];
          for (var i = 0; i < ring.length; i += 2) {
            dStr += (i === 0 ? "M" : "L") + proj(ring[i]);
          }
          dStr += "Z";
        });
        paths += '<path d="' + dStr + '" fill="' + col + '" stroke="' + strokeCol + '" stroke-width="0.8"/>';
      });
      holder.innerHTML = '<svg viewBox="0 0 ' + w + " " + h + '" width="280" height="175" focusable="false">' + paths + "</svg>";
    });
  }

  /* 5. Map Studio (3 Leaflet Sub-Apps + Keyboard District Inspector) */
  var mapTabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][data-map-slug]'));
  var mapFrame = document.getElementById("activeMapFrame");
  var mapStagePanel = document.getElementById("mapStagePanel");
  var mapLoadingState = document.getElementById("mapLoadingState");
  var mapErrorState = document.getElementById("mapErrorState");
  var retryMapBtn = document.getElementById("retryMapBtn");
  var openFullMapLink = document.getElementById("openFullMapLink");
  var currentMapSrc = "maps/prevalensi/index.html";
  var loadTimeoutId = null;

  function activateMapLayer(slug) {
    var targetTab = null;
    mapTabs.forEach(function (btn) {
      var match = btn.getAttribute("data-map-slug") === slug;
      btn.setAttribute("aria-selected", match ? "true" : "false");
      if (match) targetTab = btn;
    });
    if (!targetTab) return;

    currentMapSrc = targetTab.getAttribute("data-map-src");
    mapStagePanel.setAttribute("aria-labelledby", targetTab.id);
    openFullMapLink.setAttribute("href", currentMapSrc);
    mapErrorState.hidden = true;
    mapLoadingState.hidden = false;

    clearTimeout(loadTimeoutId);
    loadTimeoutId = setTimeout(function () {
      if (!mapLoadingState.hidden) {
        mapLoadingState.hidden = true;
      }
    }, 4500);

    mapFrame.setAttribute("src", currentMapSrc);
  }

  mapFrame.addEventListener("load", function () {
    clearTimeout(loadTimeoutId);
    mapLoadingState.hidden = true;
    mapErrorState.hidden = true;
  });

  mapFrame.addEventListener("error", function () {
    clearTimeout(loadTimeoutId);
    mapLoadingState.hidden = true;
    mapErrorState.hidden = false;
  });

  retryMapBtn.addEventListener("click", function () {
    mapErrorState.hidden = true;
    mapLoadingState.hidden = false;
    mapFrame.setAttribute("src", currentMapSrc);
  });

  mapTabs.forEach(function (tab, idx) {
    tab.addEventListener("click", function () {
      activateMapLayer(tab.getAttribute("data-map-slug"));
    });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var nextIdx = e.key === "ArrowRight"
          ? (idx + 1) % mapTabs.length
          : (idx - 1 + mapTabs.length) % mapTabs.length;
        mapTabs[nextIdx].focus();
        activateMapLayer(mapTabs[nextIdx].getAttribute("data-map-slug"));
      }
    });
  });

  Array.prototype.slice.call(document.querySelectorAll(".js-jump-layer")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var slug = btn.getAttribute("data-target-layer");
      activateMapLayer(slug);
      var petaSec = document.getElementById("peta");
      if (petaSec) petaSec.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* District Inspector Populate & Sync */
  var districtSelect = document.getElementById("districtSelect");
  var inspectorBadgeWrap = document.getElementById("inspectorBadgeWrap");
  var inspectorMetrics = document.getElementById("inspectorMetrics");

  var sortedDistricts = DISTRICTS_2024.slice().sort(function (a, b) {
    return a.NAMOBJ.localeCompare(b.NAMOBJ, "id");
  });

  sortedDistricts.forEach(function (d) {
    var opt = document.createElement("option");
    opt.value = d.NAMOBJ;
    opt.textContent = "Kec. " + d.NAMOBJ + " (" + d.KODE_BPS + ")";
    if (d.NAMOBJ === "Semarang Timur") opt.selected = true;
    districtSelect.appendChild(opt);
  });

  function updateInspector(namobj) {
    var d = null;
    for (var i = 0; i < DISTRICTS_2024.length; i++) {
      if (DISTRICTS_2024[i].NAMOBJ === namobj) {
        d = DISTRICTS_2024[i];
        break;
      }
    }
    if (!d) return;
    districtSelect.value = d.NAMOBJ;

    var tagClass = d.KLASTER_ID === 3 ? "cluster-tag--high"
      : (d.KLASTER_ID === 2 ? "cluster-tag--mid" : "cluster-tag--low");

    inspectorBadgeWrap.innerHTML =
      '<span class="cluster-tag ' + tagClass + '">Klaster K-Means: ' + escapeHtml(d.KLASTER_LABEL) + "</span>";

    inspectorMetrics.innerHTML =
      "<dt>Kode BPS</dt><dd>" + escapeHtml(d.KODE_BPS) + "</dd>" +
      "<dt>Luas Wilayah</dt><dd>" + fmt(d.LUAS_KM2, 2) + " km²</dd>" +
      "<dt>Penduduk 2024</dt><dd>" + fmt(d.POP_2024, 0) + " jiwa</dd>" +
      "<dt>Kepadatan Penduduk</dt><dd>" + fmt(d.KEPADATAN, 2) + " jiwa/km²</dd>" +
      "<dt>Unit Puskesmas</dt><dd>" + fmt(d.JML_PKM, 0) + " Puskesmas</dd>" +
      "<dt>Terduga TBC Dilayani</dt><dd>" + fmt(d.TERDUGA_TB, 0) + " orang</dd>" +
      "<dt>Kasus TBC (L / P)</dt><dd>" + fmt(d.KASUS_TBC, 0) + " (" + d.KASUS_L + " L / " + d.KASUS_P + " P)</dd>" +
      "<dt>Kasus Anak (0-14 thn)</dt><dd>" + fmt(d.KASUS_ANAK, 0) + " anak</dd>" +
      "<dt>CNR TBC Puskesmas</dt><dd>" + fmt(d.CNR_100K, 2) + " /100.000</dd>" +
      "<dt>Positivity Rate</dt><dd>" + fmt(d.POS_RATE, 2) + "%</dd>";
  }

  districtSelect.addEventListener("change", function () {
    updateInspector(districtSelect.value);
  });

  window.addEventListener("message", function (e) {
    if (e.data && e.data.type === "WEBGIS_DISTRICT_FOCUS" && e.data.district) {
      updateInspector(e.data.district.NAMOBJ);
    }
  });

  updateInspector("Semarang Timur");

  /* 6. Interactive SVG Scatter Plot (Section 04 Analisis) */
  var scatterSvg = document.getElementById("scatterSvg");
  var scatterYSelect = document.getElementById("scatterYSelect");
  var scatterTitle = document.getElementById("scatterTitle");
  var scatterReadout = document.getElementById("scatterReadout");
  var corrSummaryBoxes = document.getElementById("corrSummaryBoxes");

  function renderScatterPlot() {
    var yField = scatterYSelect.value;
    var meta = CORR_STATS[yField];
    scatterTitle.textContent = "Diagram Pencar: Kepadatan Penduduk vs " + meta.label;

    corrSummaryBoxes.innerHTML =
      '<div class="stat-box"><strong>r = ' + meta.pearson_r + '</strong><span>Pearson linier (p = ' + meta.pearson_p + ')</span></div>' +
      '<div class="stat-box"><strong>rho = ' + meta.spearman_rho + '</strong><span>Spearman rank (p = ' + meta.spearman_p + ')</span></div>';

    var isDark = htmlEl.getAttribute("data-theme") === "dark";
    var ink = isDark ? "#F3EFE4" : "#1F231D";
    var muted = isDark ? "#C2C7BA" : "#484F43";
    var gridCol = isDark ? "#3B4036" : "#C9C1AE";
    var cHigh = isDark ? "#F4A698" : "#A63222";
    var cMid = isDark ? "#F0C67A" : "#B87A1E";
    var cLow = isDark ? "#9ED4BE" : "#1E4D3B";

    var W = 640, H = 400;
    var mL = 66, mR = 28, mT = 24, mB = 52;
    var pW = W - mL - mR;
    var pH = H - mT - mB;

    var xs = DISTRICTS_2024.map(function (d) { return d.KEPADATAN; });
    var ys = DISTRICTS_2024.map(function (d) { return d[yField]; });

    var xMin = 0;
    var xMax = 13500;
    var yMin = 0;
    var yMax = Math.ceil(Math.max.apply(null, ys) * 1.16);

    function sx(v) { return mL + ((v - xMin) / (xMax - xMin)) * pW; }
    function sy(v) { return mT + pH - ((v - yMin) / (yMax - yMin)) * pH; }

    /* Linear regression trendline */
    var n = xs.length;
    var sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    for (var i = 0; i < n; i++) {
      sumX += xs[i];
      sumY += ys[i];
      sumXY += xs[i] * ys[i];
      sumXX += xs[i] * xs[i];
    }
    var slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    var intercept = (sumY - slope * sumX) / n;

    var svgParts = [];

    /* Gridlines & Ticks */
    for (var gx = 0; gx <= 12000; gx += 3000) {
      var px = sx(gx);
      svgParts.push('<line x1="' + px + '" y1="' + mT + '" x2="' + px + '" y2="' + (mT + pH) + '" stroke="' + gridCol + '" stroke-dasharray="3,3" stroke-width="1"/>');
      svgParts.push('<text x="' + px + '" y="' + (mT + pH + 20) + '" text-anchor="middle" fill="' + muted + '" font-size="11">' + fmt(gx, 0) + "</text>");
    }

    for (var s = 0; s <= 4; s++) {
      var gy = (yMax / 4) * s;
      var py = sy(gy);
      var dec = yField === "KASUS_TBC" ? 0 : 1;
      svgParts.push('<line x1="' + mL + '" y1="' + py + '" x2="' + (mL + pW) + '" y2="' + py + '" stroke="' + gridCol + '" stroke-dasharray="3,3" stroke-width="1"/>');
      svgParts.push('<text x="' + (mL - 10) + '" y="' + (py + 4) + '" text-anchor="end" fill="' + muted + '" font-size="11">' + fmt(gy, dec) + "</text>");
    }

    /* Axes */
    svgParts.push('<line x1="' + mL + '" y1="' + mT + '" x2="' + mL + '" y2="' + (mT + pH) + '" stroke="' + ink + '" stroke-width="1.5"/>');
    svgParts.push('<line x1="' + mL + '" y1="' + (mT + pH) + '" x2="' + (mL + pW) + '" y2="' + (mT + pH) + '" stroke="' + ink + '" stroke-width="1.5"/>');
    svgParts.push('<text x="' + (mL + pW / 2) + '" y="' + (H - 10) + '" text-anchor="middle" fill="' + ink + '" font-size="12" font-weight="600">Kepadatan Penduduk 2024 (jiwa/km²)</text>');
    svgParts.push('<text transform="translate(18,' + (mT + pH / 2) + ') rotate(-90)" text-anchor="middle" fill="' + ink + '" font-size="12" font-weight="600">' + escapeHtml(meta.label) + "</text>");

    /* Trendline */
    var x1L = 800, x2L = 12800;
    var y1L = slope * x1L + intercept;
    var y2L = slope * x2L + intercept;
    svgParts.push('<line x1="' + sx(x1L) + '" y1="' + sy(y1L) + '" x2="' + sx(x2L) + '" y2="' + sy(y2L) + '" stroke="' + muted + '" stroke-width="1.6" stroke-dasharray="6,4"/>');

    /* Points */
    DISTRICTS_2024.forEach(function (d, idx) {
      var cx = sx(d.KEPADATAN);
      var cy = sy(d[yField]);
      var fill = d.KLASTER_ID === 3 ? cHigh : (d.KLASTER_ID === 2 ? cMid : cLow);
      var shortName = d.NAMOBJ.replace("Semarang ", "S. ");
      var labelY = cy - 10;
      if (cy < mT + 16) labelY = cy + 16;

      svgParts.push(
        '<g class="scatter-node" tabindex="0" role="button" data-idx="' + idx + '" aria-label="Kecamatan ' + escapeHtml(d.NAMOBJ) + ", kepadatan " + fmt(d.KEPADATAN, 2) + ", " + escapeHtml(meta.label) + " " + fmt(d[yField], yField === "KASUS_TBC" ? 0 : 2) + '">' +
          '<circle class="scatter-point" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="7" fill="' + fill + '" stroke="' + ink + '" stroke-width="1.5"/>' +
          '<text x="' + cx.toFixed(1) + '" y="' + labelY.toFixed(1) + '" text-anchor="middle" fill="' + ink + '" font-size="10.5" font-weight="600">' + escapeHtml(shortName) + "</text>" +
        "</g>"
      );
    });

    scatterSvg.innerHTML = svgParts.join("");

    Array.prototype.slice.call(scatterSvg.querySelectorAll(".scatter-node")).forEach(function (node) {
      function showNode() {
        var d = DISTRICTS_2024[Number(node.getAttribute("data-idx"))];
        var dec = yField === "KASUS_TBC" ? 0 : 2;
        scatterReadout.innerHTML =
          "<strong>Kec. " + escapeHtml(d.NAMOBJ) + "</strong> (" + escapeHtml(d.KLASTER_LABEL) + "): " +
          "Kepadatan <strong>" + fmt(d.KEPADATAN, 2) + " jiwa/km²</strong> | " +
          escapeHtml(meta.label) + ": <strong>" + fmt(d[yField], dec) + " " + escapeHtml(meta.unit) + "</strong> " +
          "(Kasus Puskesmas: " + fmt(d.KASUS_TBC, 0) + " dari " + fmt(d.TERDUGA_TB, 0) + " terduga).";
        updateInspector(d.NAMOBJ);
      }
      node.addEventListener("mouseenter", showNode);
      node.addEventListener("focus", showNode);
      node.addEventListener("click", showNode);
      node.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showNode();
        }
      });
    });
  }

  scatterYSelect.addEventListener("change", renderScatterPlot);

  /* 7. Tabbed Open Data Repository (3 Tables + Search + Filter + Sort + UI States) */
  var datasetTabs = Array.prototype.slice.call(document.querySelectorAll(".js-dataset-tab"));
  var tableSearchInput = document.getElementById("tableSearchInput");
  var clusterFilterSelect = document.getElementById("clusterFilterSelect");
  var clusterFilterWrap = document.getElementById("clusterFilterWrap");
  var resetTableFilterBtn = document.getElementById("resetTableFilterBtn");
  var tableEmptyBox = document.getElementById("tableEmptyBox");
  var tableContainer = document.getElementById("tableContainer");
  var thead = document.getElementById("dataTableHead");
  var tbody = document.getElementById("dataTableBody");
  var tfoot = document.getElementById("dataTableFoot");

  var activeDataset = "olahan";
  var sortKey = "CNR_100K";
  var sortAsc = false;

  function renderDataTable() {
    var q = tableSearchInput.value.trim().toLowerCase();
    var clFilter = clusterFilterSelect.value;

    if (activeDataset === "olahan") {
      clusterFilterWrap.hidden = false;
      var cols = [
        { key: "KODE_BPS", label: "Kode BPS", num: false },
        { key: "NAMOBJ", label: "Kecamatan (NAMOBJ)", num: false },
        { key: "LUAS_KM2", label: "Luas (km²)", num: true, dec: 2 },
        { key: "POP_2024", label: "Penduduk 2024", num: true, dec: 0 },
        { key: "KEPADATAN", label: "Kepadatan (/km²)", num: true, dec: 2 },
        { key: "TERDUGA_TB", label: "Terduga TBC", num: true, dec: 0 },
        { key: "KASUS_TBC", label: "Kasus Puskesmas", num: true, dec: 0 },
        { key: "CNR_100K", label: "CNR (/100k)", num: true, dec: 2 },
        { key: "POS_RATE", label: "Positivity (%)", num: true, dec: 2 },
        { key: "KLASTER_LABEL", label: "Klaster K-Means", num: false }
      ];

      var rows = DISTRICTS_2024.filter(function (d) {
        var matchQ = !q || d.NAMOBJ.toLowerCase().indexOf(q) !== -1 || d.KODE_BPS.toLowerCase().indexOf(q) !== -1;
        var matchCl = clFilter === "ALL" || d.KLASTER_LABEL === clFilter;
        return matchQ && matchCl;
      });

      rows.sort(function (a, b) {
        var va = a[sortKey], vb = b[sortKey];
        if (typeof va === "string") {
          return sortAsc ? va.localeCompare(vb, "id") : vb.localeCompare(va, "id");
        }
        return sortAsc ? va - vb : vb - va;
      });

      if (rows.length === 0) {
        tableContainer.hidden = true;
        tableEmptyBox.hidden = false;
        return;
      }
      tableContainer.hidden = false;
      tableEmptyBox.hidden = true;

      thead.innerHTML = "<tr>" + cols.map(function (c) {
        var arrow = sortKey === c.key ? (sortAsc ? " ▲" : " ▼") : "";
        var ariaSort = sortKey === c.key ? (sortAsc ? "ascending" : "descending") : "none";
        return '<th class="' + (c.num ? "num" : "") + '" aria-sort="' + ariaSort + '">' +
          '<button type="button" class="sort-btn" data-sort="' + c.key + '">' + escapeHtml(c.label + arrow) + "</button></th>";
      }).join("") + "</tr>";

      tbody.innerHTML = rows.map(function (d) {
        return "<tr>" +
          "<td class='tabular'>" + escapeHtml(d.KODE_BPS) + "</td>" +
          "<td><strong>" + escapeHtml(d.NAMOBJ) + "</strong></td>" +
          "<td class='num'>" + fmt(d.LUAS_KM2, 2) + "</td>" +
          "<td class='num'>" + fmt(d.POP_2024, 0) + "</td>" +
          "<td class='num'>" + fmt(d.KEPADATAN, 2) + "</td>" +
          "<td class='num'>" + fmt(d.TERDUGA_TB, 0) + "</td>" +
          "<td class='num'>" + fmt(d.KASUS_TBC, 0) + "</td>" +
          "<td class='num'><strong>" + fmt(d.CNR_100K, 2) + "</strong></td>" +
          "<td class='num'>" + fmt(d.POS_RATE, 2) + "%</td>" +
          "<td>" + escapeHtml(d.KLASTER_LABEL) + "</td>" +
        "</tr>";
      }).join("");

      tfoot.innerHTML =
        "<tr>" +
          "<td colspan='2'>Total / Agregat Kota (39 Puskesmas)</td>" +
          "<td class='num'>373,78</td>" +
          "<td class='num'>1.708.833</td>" +
          "<td class='num'>4.571,76</td>" +
          "<td class='num'>34.013</td>" +
          "<td class='num'>1.491</td>" +
          "<td class='num'>87,25</td>" +
          "<td class='num'>4,38%</td>" +
          "<td>3 Kelas (k=3)</td>" +
        "</tr>";

    } else if (activeDataset === "dinkes56") {
      clusterFilterWrap.hidden = true;
      var rows56 = RAW_TABEL56.filter(function (r) {
        return !q || r.KEC.toLowerCase().indexOf(q) !== -1 || r.UNIT.toLowerCase().indexOf(q) !== -1 || r.JENIS.toLowerCase().indexOf(q) !== -1;
      });
      if (rows56.length === 0) {
        tableContainer.hidden = true;
        tableEmptyBox.hidden = false;
        return;
      }
      tableContainer.hidden = false;
      tableEmptyBox.hidden = true;

      thead.innerHTML =
        "<tr>" +
          "<th class='num'>No</th>" +
          "<th>Kecamatan</th>" +
          "<th>Puskesmas / Fasyankes (Tabel 56 hlm. 201)</th>" +
          "<th>Kategori</th>" +
          "<th class='num'>Terduga TBC</th>" +
          "<th class='num'>Kasus L</th>" +
          "<th class='num'>Kasus P</th>" +
          "<th class='num'>Total Kasus</th>" +
          "<th class='num'>Anak (0-14)</th>" +
        "</tr>";

      tbody.innerHTML = rows56.map(function (r) {
        return "<tr>" +
          "<td class='num'>" + r.NO + "</td>" +
          "<td>" + escapeHtml(r.KEC) + "</td>" +
          "<td><strong>" + escapeHtml(r.UNIT) + "</strong></td>" +
          "<td>" + escapeHtml(r.JENIS) + "</td>" +
          "<td class='num'>" + fmt(r.TERDUGA, 0) + "</td>" +
          "<td class='num'>" + fmt(r.L, 0) + "</td>" +
          "<td class='num'>" + fmt(r.P, 0) + "</td>" +
          "<td class='num'><strong>" + fmt(r.TOTAL, 0) + "</strong></td>" +
          "<td class='num'>" + fmt(r.ANAK, 0) + "</td>" +
        "</tr>";
      }).join("");

      tfoot.innerHTML =
        "<tr>" +
          "<td colspan='4'>Jumlah Kabupaten/Kota (39 Puskesmas + RS/BBKPM/Klinik)</td>" +
          "<td class='num'>47.168</td>" +
          "<td class='num'>3.714</td>" +
          "<td class='num'>3.091</td>" +
          "<td class='num'>6.805</td>" +
          "<td class='num'>1.882</td>" +
        "</tr>";

    } else {
      clusterFilterWrap.hidden = true;
      var rowsBps = DISTRICTS_2024.filter(function (d) {
        return !q || d.NAMOBJ.toLowerCase().indexOf(q) !== -1 || d.KODE_BPS.toLowerCase().indexOf(q) !== -1;
      });
      if (rowsBps.length === 0) {
        tableContainer.hidden = true;
        tableEmptyBox.hidden = false;
        return;
      }
      tableContainer.hidden = false;
      tableEmptyBox.hidden = true;

      thead.innerHTML =
        "<tr>" +
          "<th>OBJECTID</th>" +
          "<th>Kode Wilayah BPS</th>" +
          "<th>Kecamatan (Tabel 1.1.1 &amp; 3.1.1)</th>" +
          "<th class='num'>Luas Wilayah (km²)</th>" +
          "<th class='num'>Penduduk 2024 (jiwa)</th>" +
          "<th class='num'>Kepadatan Resmi BPS (/km²)</th>" +
          "<th class='num'>Jumlah Puskesmas</th>" +
        "</tr>";

      tbody.innerHTML = rowsBps.map(function (d) {
        return "<tr>" +
          "<td class='tabular'>" + d.OBJECTID + "</td>" +
          "<td class='tabular'>" + escapeHtml(d.KODE_BPS) + "</td>" +
          "<td><strong>" + escapeHtml(d.NAMOBJ) + "</strong></td>" +
          "<td class='num'>" + fmt(d.LUAS_KM2, 2) + "</td>" +
          "<td class='num'>" + fmt(d.POP_2024, 0) + "</td>" +
          "<td class='num'>" + fmt(d.KEPADATAN, 2) + "</td>" +
          "<td class='num'>" + fmt(d.JML_PKM, 0) + "</td>" +
        "</tr>";
      }).join("");

      tfoot.innerHTML =
        "<tr>" +
          "<td colspan='3'>Total Kota Semarang (BPS Dalam Angka 2025)</td>" +
          "<td class='num'>373,78</td>" +
          "<td class='num'>1.708.833</td>" +
          "<td class='num'>4.571,76</td>" +
          "<td class='num'>39</td>" +
        "</tr>";
    }

    Array.prototype.slice.call(thead.querySelectorAll(".sort-btn")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-sort");
        if (sortKey === key) {
          sortAsc = !sortAsc;
        } else {
          sortKey = key;
          sortAsc = key === "NAMOBJ" || key === "KODE_BPS";
        }
        renderDataTable();
      });
    });
  }

  datasetTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activeDataset = tab.getAttribute("data-dataset");
      datasetTabs.forEach(function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      renderDataTable();
    });
  });

  tableSearchInput.addEventListener("input", renderDataTable);
  clusterFilterSelect.addEventListener("change", renderDataTable);
  resetTableFilterBtn.addEventListener("click", function () {
    tableSearchInput.value = "";
    clusterFilterSelect.value = "ALL";
    renderDataTable();
    tableSearchInput.focus();
  });

  /* 8. Copy Email & Accessible Contact Form */
  function copyTextWithFeedback(text, statusEl, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = msg;
        statusEl.hidden = false;
      }).catch(function () {
        statusEl.textContent = "Salin manual teks berikut: " + text;
        statusEl.hidden = false;
      });
    } else {
      statusEl.textContent = "Salin manual teks berikut: " + text;
      statusEl.hidden = false;
    }
  }

  var copyEmailBtn = document.getElementById("copyEmailBtn");
  var emailCopyStatus = document.getElementById("emailCopyStatus");

  copyEmailBtn.addEventListener("click", function () {
    copyTextWithFeedback(
      "maxakbar19@gmail.com",
      emailCopyStatus,
      "Berhasil disalin: maxakbar19@gmail.com telah tersimpan di papan klip."
    );
  });

  var contactForm = document.getElementById("contactForm");
  var senderName = document.getElementById("senderName");
  var senderEmail = document.getElementById("senderEmail");
  var senderTopic = document.getElementById("senderTopic");
  var senderMessage = document.getElementById("senderMessage");
  var errName = document.getElementById("errSenderName");
  var errEmail = document.getElementById("errSenderEmail");
  var errMsg = document.getElementById("errSenderMessage");
  var contactFormStatus = document.getElementById("contactFormStatus");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var nameVal = senderName.value.trim();
    var emailVal = senderEmail.value.trim();
    var msgVal = senderMessage.value.trim();
    var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

    errName.hidden = nameVal.length >= 2;
    errEmail.hidden = validEmail;
    errMsg.hidden = msgVal.length >= 10;

    senderName.setAttribute("aria-invalid", errName.hidden ? "false" : "true");
    senderEmail.setAttribute("aria-invalid", errEmail.hidden ? "false" : "true");
    senderMessage.setAttribute("aria-invalid", errMsg.hidden ? "false" : "true");

    if (!errName.hidden) { senderName.focus(); return; }
    if (!errEmail.hidden) { senderEmail.focus(); return; }
    if (!errMsg.hidden) { senderMessage.focus(); return; }

    var subject = encodeURIComponent("[WebGIS TBC 2024] " + senderTopic.value + " - " + nameVal);
    var body = encodeURIComponent(
      "Nama Pengirim: " + nameVal + "\n" +
      "Email Pengirim: " + emailVal + "\n" +
      "Topik: " + senderTopic.value + "\n\n" +
      "Pesan:\n" + msgVal
    );

    contactFormStatus.textContent = "Validasi berhasil: Membuka draf email ke maxakbar19@gmail.com untuk dikirimkan.";
    contactFormStatus.hidden = false;
    window.location.href = "mailto:maxakbar19@gmail.com?subject=" + subject + "&body=" + body;
  });

  /* Initial Render */
  renderMiniAtlasMaps();
  renderScatterPlot();
  renderDataTable();
})();
