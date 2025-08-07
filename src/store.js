import { writable } from 'svelte/store';

// Global reactive stores
export const selectedStock = writable(null);
export const currentPrice = writable(null);
export const priceHistory = writable([]);
export const stockList = writable([]);
export const alertSettings = writable({ 
  threshold: '', 
  condition: 'above', 
  active: false 
});
export const alerts = writable([]);
export const isLoading = writable(false);