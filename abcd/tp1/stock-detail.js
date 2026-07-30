$(function () {
  const $overlay = $("#stockModalOverlay");

  function openModal(displaySymbol) {
    // Clear display tags and translate NIFTY BANK placeholder cleanly if requested
    let targetSymbol = displaySymbol;
    if (displaySymbol === "NIFTY BANK") targetSymbol = "BANKNIFTY";
    if (displaySymbol === "TMPV") targetSymbol = "TATAMOTORS"; // Map fallback target symbol

    $("#sm-symbol").text(displaySymbol);
    $("#sm-fullname").text(`${displaySymbol} Live Market Graph`);
    $("#sm-price").text("Live");
    $("#sm-change").text("");
    $("#sm-ohlc").empty();
    
    $overlay.addClass("open");

    // Instantly generate and embed the live TradingView candlestick widget
    new TradingView.widget({
      "width": "100%",
      "height": 400,
      "symbol": "NSE:" + targetSymbol,
      "interval": "D",
      "timezone": "Asia/Kolkata",
      "theme": "light",
      "style": "1", // Set style to 1 for professional Candlesticks
      "locale": "en",
      "toolbar_bg": "#f1f3f6",
      "enable_publishing": false,
      "hide_side_toolbar": false, // Shows drawing tools panel exactly like Zerodha Kite
      "allow_symbol_change": true,
      "container_id": "tradingview_chart_frame",
      "studies": [
        "Volume@tv-basicstudies" // Adds volume indicators at the bottom
      ]
    });

    $("#sm-status").text("Connected via live TradingView stream feed");
  }

  function closeModal() {
    $overlay.removeClass("open");
    $("#tradingview_chart_frame").empty(); // Clear widget frame out on collapse
  }

  /* ===================== WATCHLIST & ROW CLICK TRIGGERS ===================== */
  $(document).on("click", ".watchlist li", function (e) {
    if ($(e.target).closest(".wl-actions").length) return;
    const sym = $(this).data("symbol");
    if (sym) openModal(sym);
  });

  $(document).on("click", ".wl-actions [data-action='chart']", function (e) {
    e.stopPropagation();
    const sym = $(this).closest("li").data("symbol");
    if (sym) openModal(sym);
  });

  $(document).on("click", "#gainers-list li, #losers-list li", function () {
    const sym = $(this).data("symbol");
    if (sym) openModal(sym);
  });

  $(document).on("click", ".clickable-row", function () {
    const sym = $(this).data("symbol");
    if (sym) openModal(sym);
  });

  $("#smClose").on("click", closeModal);
  $overlay.on("click", function (e) { if (e.target === this) closeModal(); });
  $(document).on("keydown", function (e) { if (e.key === "Escape") closeModal(); });
});