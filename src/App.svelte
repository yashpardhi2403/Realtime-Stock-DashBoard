<script>
  import { onMount, onDestroy } from 'svelte';
  import { selectedStock, currentPrice, priceHistory, alertSettings, alerts } from './stores.js';
  import stockAPI from './api/stockAPI.js';
  
  import StockDropdown from './components/StockDropdown.svelte';
  import PriceDisplay from './components/PriceDisplay.svelte';
  import PriceChart from './components/PriceChart.svelte';
  import AlertSetter from './components/AlertSetter.svelte';
  import AlertBanner from './components/AlertBanner.svelte';
  import APIConfig from './components/APIConfig.svelte';

  let priceUpdateInterval;

  // Data fetching functions
  async function fetchCurrentPrice(symbol) {
    const price = await stockAPI.getStockPrice(symbol);
    if (price) {
      currentPrice.set(price);
      checkAlerts(price);
    }
  }

  async function fetchPriceHistory(symbol) {
    const history = await stockAPI.getStockHistory(symbol);
    priceHistory.set(history);
  }

  function checkAlerts(price) {
    alertSettings.update(settings => {
      if (!settings.active || settings.stock !== price.symbol) return settings;

      const conditionMet = settings.condition === 'above' 
        ? price.price > settings.threshold
        : price.price < settings.threshold;

      if (conditionMet) {
        alerts.update(list => [...list, {
          stock: price.symbol,
          price: price.price,
          threshold: settings.threshold,
          condition: settings.condition,
          timestamp: new Date()
        }]);

        // Deactivate alert after triggering
        return { ...settings, active: false };
      }
      return settings;
    });
  }

  function startPriceUpdates(symbol) {
    if (priceUpdateInterval) {
      clearInterval(priceUpdateInterval);
    }

    fetchCurrentPrice(symbol);
    fetchPriceHistory(symbol);

    priceUpdateInterval = setInterval(() => {
      fetchCurrentPrice(symbol);
      fetchPriceHistory(symbol);
    }, 5000);
  }

  function stopPriceUpdates() {
    if (priceUpdateInterval) {
      clearInterval(priceUpdateInterval);
      priceUpdateInterval = null;
    }
  }

  // Subscribe to stock selection changes
  const unsubscribe = selectedStock.subscribe((symbol) => {
    if (symbol) {
      startPriceUpdates(symbol);
    } else {
      stopPriceUpdates();
      currentPrice.set(null);
      priceHistory.set([]);
    }
  });

  onDestroy(() => {
    stopPriceUpdates();
    unsubscribe();
  });
</script>

<div class="container">
  <div class="header">
    <h1>Stock Dashboard</h1>
    <p>Real-time stock monitoring with alerts</p>
  </div>
  
  <div class="dashboard">
    <StockDropdown />
    <PriceDisplay />
    <PriceChart />
    <AlertSetter />
    <APIConfig />
  </div>
</div>

<AlertBanner />

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }

  .header {
    text-align: center;
    margin-bottom: 30px;
    color: white;
  }

  .header h1 {
    font-size: 2.5rem;
    margin-bottom: 10px;
    font-weight: 700;
  }

  .header p {
    opacity: 0.9;
    font-size: 1.1rem;
  }

  .dashboard {
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }

  @media (max-width: 768px) {
    .dashboard {
      grid-template-columns: 1fr;
    }
    
    .header h1 {
      font-size: 2rem;
    }
  }
</style>