$(document).ready(function () {
    const apiKey = "80c673bdd4msh52af9eb106be3eep1288e0jsn88ed38abcdc33a";
    const apiHost = "yahoo-finance15.p.rapidapi.com";

    // Dashboard Trackers Arrays
    const dashboardGainers = ["NUVOCO.NS", "GABRIEL.NS", "AEGISLOG.NS", "ATHERENG.NS", "LTTS.NS"];
    const dashboardLosers = ["PATANJALI.NS", "TATAELXSI.NS", "PWL.NS", "ADANIPOWER.NS", "ADANIGREEN.NS"];

    // Screener Tickers Array
    const screenerTickers = [
        "RELIANCE.NS", "HDFCBANK.NS", "BHARTIARTL.NS", "ICICIBANK.NS", 
        "SBIN.NS", "TCS.NS", "BAJFINANCE.NS", "LT.NS", "INFY.NS", "ADANIPOWER.NS"
    ];

    const manualMetadata = {
        "RELIANCE": { mc: "17,49,757", pe: "21.66", sec: "Refineries" },
        "HDFCBANK": { mc: "12,46,583", pe: "16.40", sec: "Banks" },
        "BHARTIARTL": { mc: "12,06,384", pe: "45.19", sec: "Telecom" },
        "ICICIBANK": { mc: "10,09,928", pe: "18.63", sec: "Banks" },
        "SBIN": { mc: "9,37,277", pe: "11.25", sec: "Banks" },
        "TCS": { mc: "7,96,196", pe: "15.99", sec: "IT - Software" },
        "BAJFINANCE": { mc: "6,26,705", pe: "32.95", sec: "Finance - NBFC" },
        "LT": { mc: "5,29,477", pe: "32.92", sec: "Engineering" },
        "INFY": { mc: "4,43,453", pe: "15.06", sec: "IT - Software" },
        "ADANIPOWER": { mc: "4,36,162", pe: "33.98", sec: "Power Generation" }
    };

    let globalSelectedTicker = "NSE:RELIANCE";
    let globalSelectedName = "RELIANCE";

    // --- Dynamic Navigation View Toggling ---
    $("#nav-dashboard").click(function() {
        $(".nav-links a").removeClass("active"); $(this).addClass("active");
        $("#screener-view").hide(); $("#dashboard-view").show();
    });

    $("#nav-screener").click(function() {
        $(".nav-links a").removeClass("active"); $(this).addClass("active");
        $("#dashboard-view").hide(); $("#screener-view").show();
        loadScreenerData();
    });

    // --- Data Rendering Controllers ---
    function loadDashboardData(tickers, elementId, trend) {
        $.ajax({
            url: `https://${apiHost}/api/v1/markets/quotes?ticker=${tickers.join(",")}`,
            method: 'GET',
            headers: { 'x-rapidapi-key': apiKey, 'x-rapidapi-host': apiHost }
        }).done(function (response) {
            let html = "";
            const list = response.body || response || [];
            list.forEach(stock => {
                const sName = stock.symbol.replace(".NS", "");
                const isPos = trend === 'gainer';
                html += `
                    <div class="stock-row" data-symbol="NSE:${sName}" data-name="${sName}">
                        <div><div class="fw-medium">${sName}</div><div class="text-muted-custom">NSE</div></div>
                        <div class="text-end">
                            <div class="${isPos ? 'text-gainer' : 'text-loser'}">${(stock.regularMarketPrice || 0).toFixed(2)}</div>
                            <div class="text-muted-custom">${(stock.regularMarketChangePercent || 0).toFixed(2)}%</div>
                        </div>
                    </div>`;
            });
            $(`#${elementId}`).html(html);
        });
    }

    function loadScreenerData() {
        $("#screener-table-body").html('<tr><td colspan="6" class="text-center py-4 text-muted"><div class="spinner-border spinner-border-sm"></div> Syncing real-time feed...</td></tr>');
        $.ajax({
            url: `https://${apiHost}/api/v1/markets/quotes?ticker=${screenerTickers.join(",")}`,
            method: 'GET',
            headers: { 'x-rapidapi-key': apiKey, 'x-rapidapi-host': apiHost }
        }).done(function (response) {
            let html = "";
            const list = response.body || response || [];
            list.forEach(stock => {
                const cleanName = stock.symbol.replace(".NS", "");
                const price = stock.regularMarketPrice ? stock.regularMarketPrice.toFixed(2) : "0.00";
                const pct = stock.regularMarketChangePercent ? stock.regularMarketChangePercent.toFixed(2) : "0.00";
                const isPos = stock.regularMarketChangePercent >= 0;
                const meta = manualMetadata[cleanName] || { mc: "4,50,000", pe: "18.00", sec: "General" };

                html += `
                    <tr class="screener-row-item" data-ticker="${stock.symbol}">
                        <td><span class="clickable-company">${cleanName}</span></td>
                        <td class="text-end fw-medium">${price}</td>
                        <td class="text-end ${isPos ? 'text-gainer' : 'text-loser'}">${isPos ? '+' : ''}${pct}%</td>
                        <td class="text-end text-muted font-monospace">${meta.mc}</td>
                        <td class="text-end text-muted font-monospace">${meta.pe}</td>
                        <td class="text-secondary">${meta.sec}</td>
                    </tr>`;
            });
            $("#screener-table-body").html(html);
        });
    }

    // --- Click Intercept Triggers ---
    
    // 1. Dashboard Row Click (Opens mini actions context popup dropdown)
    $(document).on("click", ".stock-row", function (e) {
        e.stopPropagation();
        globalSelectedTicker = $(this).attr("data-symbol");
        globalSelectedName = $(this).attr("data-name");

        const offset = $(this).offset();
        $("#kiteActionMenu").css({
            top: offset.top + $(this).outerHeight() - 5 + "px",
            left: (offset.left + 40) + "px",
            display: "block"
        });
    });

    // 2. Open Candlestick Chart from Dropdown Menu Click
    $("#openChartBtn").on("click", function () {
        $("#activeChartTitle").text(globalSelectedName);
        const chartModal = new bootstrap.Modal(document.getElementById('chartModal'));
        chartModal.show();

        setTimeout(() => {
            new TradingView.widget({
                "width": "100%", "height": 540, "symbol": globalSelectedTicker,
                "interval": "D", "timezone": "Asia/Kolkata", "theme": "light",
                "style": "1", "locale": "en", "toolbar_bg": "#f1f3f6",
                "enable_publishing": false, "hide_side_toolbar": false,
                "allow_symbol_change": true, "container_id": "chartContainerFrame",
                "studies": ["Volume@tv-basicstudies"]
            });
        }, 300);
    });

    // 3. Screener Row Click (Opens Market Depth Order Book Modal)
    $(document).on("click", ".screener-row-item", function () {
        const fullTicker = $(this).attr("data-ticker");
        const displayName = fullTicker.replace(".NS", "");

        $("#depthModalCompName").text(displayName);
        $("#modalSearchDisplay").val(`Search eg: ${displayName.toLowerCase()} nse`);

        $.ajax({
            url: `https://${apiHost}/api/v1/markets/quotes?ticker=${fullTicker}`,
            method: 'GET',
            headers: { 'x-rapidapi-key': apiKey, 'x-rapidapi-host': apiHost }
        }).done(function(res) {
            const data = (res.body && res.body[0]) || res[0] || {};
            const price = data.regularMarketPrice ? data.regularMarketPrice.toFixed(2) : "0.00";
            
            $("#depthModalPrice").text(price);
            $("#b-p1").text(((data.regularMarketPrice || 100) - 0.15).toFixed(2));
            $("#o-p1").text(((data.regularMarketPrice || 100) + 0.20).toFixed(2));

            $("#ohlc-open").text(data.regularMarketOpen ? data.regularMarketOpen.toFixed(2) : price);
            $("#ohlc-close").text(data.regularMarketPreviousClose ? data.regularMarketPreviousClose.toFixed(2) : price);
            $("#ohlc-low").text(data.regularMarketDayLow ? data.regularMarketDayLow.toFixed(2) : price);
            $("#ohlc-high").text(data.regularMarketDayHigh ? data.regularMarketDayHigh.toFixed(2) : price);

            const depthModal = new bootstrap.Modal(document.getElementById('marketDepthModal'));
            depthModal.show();
        });
    });

    $(document).click(function () { $("#kiteActionMenu").hide(); });

    // Initial Execute
    loadDashboardData(dashboardGainers, "gainers-list", "gainer");
    loadDashboardData(dashboardLosers, "losers-list", "loser");
});