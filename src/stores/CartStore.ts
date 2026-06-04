import { makeAutoObservable } from 'mobx';
import { CartItem, Product } from '../types';

const CART_STORAGE_KEY = 'sembark_cart';

class CartStore {
  items: CartItem[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        this.items = JSON.parse(stored);
      }
    } catch {
      this.items = [];
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
    } catch {}
  }

  addItem(product: Product) {
    const existing = this.items.find((i) => i.product.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ product, quantity: 1 });
    }
    this.saveToStorage();
  }

  removeItem(productId: number) {
    this.items = this.items.filter((i) => i.product.id !== productId);
    this.saveToStorage();
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.items.find((i) => i.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
        this.saveToStorage();
      }
    }
  }

  clearCart() {
    this.items = [];
    this.saveToStorage();
  }

  get totalItems(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  get totalPrice(): number {
    return this.items.reduce(
      (sum, i) => sum + i.product.price * i.quantity,
      0
    );
  }

  isInCart(productId: number): boolean {
    return this.items.some((i) => i.product.id === productId);
  }
}

export const cartStore = new CartStore();
