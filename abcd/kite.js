$(document).ready(function() {
    
    // 1. WATCHLIST CENTRAL REAL-TIME MODELS
    let globalMarketTickers = [
        { id: "HDFCBANK", grp: "BSE", basePrice: 818.60, pctDelta: -0.69 },
        { id: "INFY", grp: "NSE", basePrice: 1102.60, pctDelta: 3.24 },
        { id: "TCS", grp: "NSE EVENT", basePrice: 2181.45, pctDelta: 5.43 },
        { id: "ONGC", grp: "NSE", basePrice: 248.45, pctDelta: 1.42 },
        { id: "HINDUNILVR", grp: "BSE", basePrice: 2134.85, pctDelta: -0.67 },
        { id: "GOLDBEES", grp: "NSE", basePrice: 116.95, pctDelta: -1.01 }
    ];

    // 2. LIVE INJECTION LAYER FOR LEFT WATCHLIST
    function refreshSidebarWatchlist() {
        let listContainer = $('#live-watchlist-wrapper').empty();

        globalMarketTickers.forEach(function(ticker) {
            let metricColor = ticker.pctDelta >= 0 ? "text-success" : "text-danger";
            let chevronVector = ticker.pctDelta >= 0 ? "fa-chevron-up" : "fa-chevron-down";

            let tickerRowHTML = `
                <div class="d-flex justify-content-between align-items-center ticker-cell-row cursor-pointer">
                    <div>
                        <span class="fw-medium text-dark-gray">${ticker.id}</span>
                        <span class="text-muted font-xs ms-1">${ticker.grp}</span>
                    </div>
                    <div class="text-end">
                        <span class="${metricColor} fw-medium me-2">${ticker.basePrice.toFixed(2)}</span>
                        <span class="text-muted font-xs">${ticker.pctDelta > 0 ? '+' : ''}${ticker.pctDelta.toFixed(2)}% <i class="fa-solid ${chevronVector} font-xs ${metricColor}"></i></span>
                    </div>
                </div>
            `;
            listContainer.append(tickerRowHTML);
        });
    }

    // 3. LIVE INJECTION LAYER FOR DASHBOARD MINI WIDGET CARDS
    function refreshDashboardWidgets() {
        let gainersContainer = $('#dashboard-gainers-box').empty();
        let losersContainer = $('#dashboard-losers-box').empty();

        globalMarketTickers.forEach(function(item) {
            let rowWidgetHTML = `
                <div class="d-flex justify-content-between font-xs">
                    <span>${item.id} <span class="text-muted font-xs">NSE</span></span>
                    <strong class="${item.pctDelta >= 0 ? 'text-success' : 'text-danger'}">${item.basePrice.toFixed(2)}</strong>
                    <span class="${item.pctDelta >= 0 ? 'text-success' : 'text-danger'}">${item.pctDelta > 0 ? '+' : ''}${item.pctDelta.toFixed(2)}%</span>
                </div>
            `;
            if (item.pctDelta >= 0) {
                gainersContainer.append(rowWidgetHTML);
            } else {
                losersContainer.append(rowWidgetHTML);
            }
        });
    }

    // 4. REAL-TIME DATA TICK TICKER SIMULATOR (Fakes live API changes)
    setInterval(function() {
        globalMarketTickers.forEach(function(stock) {
            // Apply a slight random fluctuation to simulate dynamic live quote streaming
            let pricingVariance = (Math.random() * 0.5) * (Math.random() > 0.48 ? 1 : -1);
            stock.basePrice += pricingVariance;
            stock.pctDelta += (pricingVariance / stock.basePrice) * 100;
        });

        // Trigger updates across active panel grids
        refreshSidebarWatchlist();
        refreshDashboardWidgets();
    }, 1500);

    // 5. MAIN WORKSPACE TAB DESK SWITCH NAVIGATION LAYER
    $('.nav-workspace-link').on('click', function(e) {
        e.preventDefault();
        $('.nav-workspace-link').removeClass('active');
        $(this).addClass('active');

        let targetViewId = $(this).data('view');
        $('.workspace-tab-pane').addClass('d-none');
        $('#pane-' + targetViewId).removeClass('d-none');
    });

    // 6. DASHBOARD AREA SUBTABS CONTROLLER (IPO / Calendar / Earnings)
    $('#calendar-tabs-row span').on('click', function() {
        $('#calendar-tabs-row span').removeClass('active');
        $(this).addClass('active');

        let subContentId = $(this).data('tab');
        $('.calendar-sub-content').addClass('d-none');
        $('#' + subContentId).removeClass('d-none');
    });

    // 7. HOLDINGS PANE AREA SUBTABS CONTROLLER (All / Equity / Mutual funds)
    $('#pane-holdings .workspace-subtabs span').on('click', function() {
        $('#pane-holdings .workspace-subtabs span').removeClass('active text-dark').addClass('text-muted');
        $(this).addClass('active text-dark').removeClass('text-muted');

        let targetHoldingTab = $(this).data('holding-tab');
        if (targetHoldingTab === "mf") {
            $('#holding-sub-equity').addClass('d-none');
            $('#holding-sub-mf').removeClass('d-none');
        } else {
            $('#holding-sub-mf').addClass('d-none');
            $('#holding-sub-equity').removeClass('d-none');
        }
    });

    // Initial trigger rendering invocations
    refreshSidebarWatchlist();
    refreshDashboardWidgets();
});