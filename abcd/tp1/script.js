$(function () {

  /* ===================== RENDER WATCHLIST ===================== */
  function renderWatchlist() {
    const $ul = $("#watchlist").empty();
    WATCHLIST.forEach(item => {
      const upClass = item.up ? "up-color" : "down-color";
      const arrow = item.up ? "fa-caret-up" : "fa-caret-down";
      const tagHtml = item.tag ? `<span class="wl-tag">${item.tag}</span>` : "";
      $ul.append(`
        <li data-symbol="${item.sym}">
          <div class="wl-left">
            <span class="wl-sym ${upClass}">${item.sym}${tagHtml}</span>
          </div>
          <div class="wl-right">
            <span class="wl-chg ${upClass}">${item.chg.toFixed(2)}</span>
            <span class="wl-pct ${upClass}"><i class="fa-solid ${arrow}"></i>${item.pct.toFixed(2)}%</span>
            <span class="wl-ltp ${upClass}">${item.ltp.toFixed(2)}</span>
          </div>
          <div class="wl-actions">
            <button class="wl-btn buy" title="Buy (B)" data-action="buy">B</button>
            <button class="wl-btn sell" title="Sell (S)" data-action="sell">S</button>
            <button class="wl-btn" title="Chart" data-action="chart"><i class="fa-solid fa-chart-line"></i></button>
            <button class="wl-btn" title="More" data-action="more"><i class="fa-solid fa-ellipsis"></i></button>
          </div>
        </li>
      `);
    });
    $("#wl-count, #wl-count2").text(WATCHLIST.length);
  }

  /* ===================== RENDER GAINERS / LOSERS ===================== */
  function renderMovers(list, targetId) {
    const $ul = $(targetId).empty();
    list.forEach(item => {
      const cls = item.pct >= 0 ? "up-color" : "down-color";
      const arrow = item.pct >= 0 ? "fa-caret-up" : "fa-caret-down";
      $ul.append(`
        <li data-symbol="${item.sym}">
          <div>
            <span class="mv-sym">${item.sym}</span>
            <span class="mv-exch">${item.exch}</span>
          </div>
          <div>
            <span class="mv-ltp">${item.ltp.toLocaleString("en-IN", {minimumFractionDigits:2})}</span>
            <span class="mv-pct ${cls}"><i class="fa-solid ${arrow}"></i> ${Math.abs(item.pct).toFixed(2)}%</span>
          </div>
        </li>
      `);
    });
  }

  /* ===================== RENDER CALENDARS ===================== */
  function renderEarnings() {
    const $tb = $("#earnings-body").empty();
    EARNINGS_CAL.forEach(row => {
      $tb.append(`<tr><td>${row.name} <span class="tag">${row.tag}</span></td><td class="rowdate">${row.date}</td></tr>`);
    });
  }

  function renderEcon() {
    const $tb = $("#econ-body").empty();
    ECON_CAL.forEach(row => {
      $tb.append(`
        <tr>
          <td class="rowdate">${row.date}</td>
          <td><span class="dot-mark ${row.dot}"></span>${row.event}</td>
          <td>${row.prev}</td>
          <td>${row.actual}</td>
        </tr>`);
    });
  }

  function renderIpoCalendar() {
    const $live = $("#ipo-live").empty();
    IPO_LIVE.forEach(row => {
      $live.append(`
        <div class="ipo-row">
          <span class="name ${row.highlight ? "highlight" : ""}">${row.name}${row.tag ? `<span class="tag">${row.tag}</span>` : ""}</span>
          <span class="date">${row.date}</span>
        </div>`);
    });
    const $up = $("#ipo-upcoming").empty();
    IPO_UPCOMING.forEach(row => {
      $up.append(`
        <div class="ipo-row">
          <span class="name">${row.name}<span class="tag">${row.tag}</span></span>
          <span class="date">${row.date}</span>
        </div>`);
    });
  }

  /* ===================== RENDER IPO BIDS TABLE ===================== */
  function renderIpoBids() {
    const $tb = $("#ipo-body").empty();
    IPO_BIDS.forEach(row => {
      const btn = row.status === "apply"
        ? `<button class="btn-apply">Apply</button>`
        : `<button class="btn-closed">CLOSED</button>`;
      $tb.append(`
        <tr>
          <td class="ipo-name">${row.sym}${row.sme ? `<span class="ipo-sme">SME</span>` : ""}<small>${row.name}</small></td>
          <td>${row.date}</td>
          <td>${row.price}</td>
          <td>${row.min}<span class="ipo-qty">${row.qty}</span></td>
          <td>${btn}</td>
        </tr>`);
    });
    $("#ipo-count").text(IPO_BIDS.filter(r => r.status === "apply").length);
  }

  /* ===================== RENDER SCREENER ===================== */
  function renderScreener() {
    const $tb = $("#screener-body").empty();
    SCREENER.forEach(row => {
      const cls = row.pct >= 0 ? "up-color" : "down-color";
      $tb.append(`
        <tr data-symbol="${row.sym}" class="clickable-row">
          <td>${row.sym}</td>
          <td>${row.ltp.toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
          <td class="${cls}">${row.pct >= 0 ? "" : ""}${row.pct.toFixed(2)}%</td>
          <td>${row.cap}</td>
        </tr>`);
    });
  }

  /* ===================== RENDER FUNDS ===================== */
  function renderFunds() {
    [ "#funds-equity", "#funds-commodity" ].forEach(sel => {
      const $c = $(sel).empty();
      FUNDS_ROWS.forEach(row => {
        $c.append(`
          <div class="frow ${row.highlight ? "highlight" : ""}">
            <span class="label">${row.label}</span>
            <span class="val">${row.value}</span>
          </div>`);
      });
    });
  }

  /* ===================== MARKET OVERVIEW CHART ===================== */
  function renderChart() {
    const ctx = document.getElementById("marketChart");
    if (!ctx || typeof Chart === "undefined") return;
    new Chart(ctx, {
      type: "line",
      data: {
        labels: MARKET_OVERVIEW.labels,
        datasets: [{
          label: "NIFTY 50",
          data: MARKET_OVERVIEW.data,
          borderColor: "#387ed1",
          backgroundColor: "rgba(56,126,209,0.06)",
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.35,
          fill: true,
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#9aa0a6", font: { size: 11 } } },
          y: { display: false }
        },
        elements: { line: { borderJoinStyle: "round" } }
      }
    });
  }

  /* ===================== TAB SWITCHING (top nav) ===================== */
  $(".tab-link").on("click", function (e) {
    e.preventDefault();
    $(".tab-link").removeClass("active");
    $(this).addClass("active");
    const target = $(this).data("tab");
    $(".tab-pane").removeClass("active");
    $("#" + target).addClass("active");
  });

  /* ===================== DASHBOARD SUB-TABS ===================== */
  $(".dash-subtabs .dash-subtab").on("click", function () {
    const $group = $(this).closest(".dash-subtabs");
    $group.find(".dash-subtab").removeClass("active");
    $(this).addClass("active");

    // Only the Dashboard/Screener subtab pair actually swaps content
    const sub = $(this).data("sub");
    if (sub) {
      $(".dash-sub-content").removeClass("active");
      $("#" + sub).addClass("active");
    }
  });

  /* ===================== CALENDAR SUB-TABS ===================== */
  $(".cal-subtab").on("click", function () {
    $(".cal-subtab").removeClass("active");
    $(this).addClass("active");
    const target = $(this).data("cal");
    $(".cal-content").removeClass("active");
    $("#cal-" + target).addClass("active");
  });

  /* ===================== INIT ===================== */
  renderWatchlist();
  renderMovers(GAINERS, "#gainers-list");
  renderMovers(LOSERS, "#losers-list");
  renderEarnings();
  renderEcon();
  renderIpoCalendar();
  renderIpoBids();
  renderScreener();
  renderFunds();
  renderChart();

});
