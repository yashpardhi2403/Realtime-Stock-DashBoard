# Stock Dashboard - Svelte

A real-time stock market dashboard built with Svelte, Chart.js, and external stock APIs. Features live price updates, interactive charts, and customizable price alerts.

## 🚀 Features

- **Real-time Stock Data**: Live price updates every 5 seconds
- **Multiple API Support**: Alpha Vantage, Finnhub, IEX Cloud with fallback simulation
- **Interactive Charts**: Historical price visualization with Chart.js
- **Price Alerts**: Threshold-based notifications system
- **Responsive Design**: Mobile-friendly glassmorphism UI
- **15+ Stocks**: Extended stock universe including FAANG and popular tech stocks

## 📁 Project Structure

```
stock-dashboard-svelte/
├── public/
│   └── index.html              # Main HTML template
├── src/
│   ├── main.js                 # App entry point
│   ├── App.svelte              # Root component
│   ├── stores.js               # Reactive state management
│   ├── api/
│   │   └── stockAPI.js         # API integration layer
│   ├── components/
│   │   ├── StockDropdown.svelte    # Stock selection
│   │   ├── PriceDisplay.svelte     # Current price display
│   │   ├── PriceChart.svelte       # Chart.js integration
│   │   ├── AlertSetter.svelte      # Alert configuration
│   │   ├── AlertBanner.svelte      # Alert notifications
│   │   └── APIConfig.svelte        # API key management
│   └── styles/
│       └── global.css          # Global styles
├── package.json
├── vite.config.js
├── svelte.config.js
└── README.md
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone or download the project files**
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🔧 API Configuration

### Supported APIs

The application supports three external stock APIs:

1. **Alpha Vantage** (Recommended for beginners)
   - Free tier: 5 calls/minute, 500 calls/day
   - [Get API Key](https://www.alphavantage.co/support/#api-key)

2. **Finnhub**
   - Free tier: 60 calls/minute
   - [Register here](https://finnhub.io/register)

3. **IEX Cloud**
   - Free tier: 50,000 messages/month
   - [Get API Key](https://iexcloud.io/console/)

### How to Enable Real Data

1. Get a free API key from one of the providers above
2. In the application, go to "API Configuration" panel
3. Select your provider and enter your API key
4. Click "Enable Real Data"
5. The app will now fetch real stock prices!

**Note**: Without an API key, the app runs with simulated data for demonstration purposes.

## 🎯 Available Stocks

- **Tech Giants**: AAPL, MSFT, GOOGL, AMZN, META
- **Electric Vehicles**: TSLA
- **Graphics & AI**: NVDA
- **Streaming**: NFLX, SPOT
- **Social Media**: TWTR, SNAP
- **Fintech**: SQ, PYPL, UBER
- **Enterprise**: CRM

## 💡 Key Components

### StockDropdown.svelte
- Fetches and displays available stocks
- Handles stock selection
- Refresh functionality

### PriceDisplay.svelte
- Shows current stock price
- Displays price change ($ and %)
- Color-coded positive/negative changes
- Last update timestamp

### PriceChart.svelte
- Interactive Chart.js line chart
- Shows last 10 price points
- Auto-updates with new data
- Responsive design

### AlertSetter.svelte
- Configure price thresholds
- Choose "above" or "below" conditions
- Visual status indicators

### AlertBanner.svelte
- Toast-style notifications
- Auto-dismiss after 10 seconds
- Multiple alert support

### APIConfig.svelte
- API provider selection
- Secure API key input
- Status feedback

## 🏗️ Architecture

### State Management
Uses Svelte's built-in stores for reactive state:
- `selectedStock`: Currently selected stock symbol
- `currentPrice`: Latest price data
- `priceHistory`: Array of historical prices
- `alertSettings`: Alert configuration
- `alerts`: Active alert notifications

### API Layer
- Multi-provider support with graceful fallbacks
- Error handling and retry logic
- Rate limiting considerations
- Simulated data for development

### Real-time Updates
- `setInterval` for periodic price updates (5 seconds)
- Reactive UI updates via Svelte stores
- Alert monitoring on each price update

## 🎨 Styling

- **Modern glassmorphism design**
- **CSS Grid responsive layout**
- **Smooth animations and transitions**
- **Mobile-first approach**
- **Accessibility-friendly focus states**

## 🚀 Deployment Options

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Deploy to Vercel/Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Configure environment variables for API keys (if using backend)

## 🔮 Future Enhancements

- **WebSocket integration** for true real-time data
- **More chart types** (candlestick, volume)
- **Portfolio tracking** with buy/sell functionality
- **News integration** for stock-related news
- **Advanced alerts** (moving averages, technical indicators)
- **Dark/Light theme toggle**
- **Data export** (CSV, PDF reports)

## 🐛 Troubleshooting

### Common Issues

1. **Charts not displaying**
   - Ensure Chart.js is properly imported
   - Check browser console for errors

2. **API calls failing**
   - Verify API key is correct
   - Check API rate limits
   - Ensure CORS is enabled

3. **Build errors**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

## 📄 License

MIT License - feel free to use for personal and commercial projects.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a Pull Request

---

**Built with ❤️ using Svelte, Chart.js, and modern web technologies**