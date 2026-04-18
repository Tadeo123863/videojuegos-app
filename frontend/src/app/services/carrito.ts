import { Injectable, signal, effect } from '@angular/core';

export interface CarritoItem {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
  imagen: string;
}

@Injectable({ providedIn: 'root' })
export class CarritoService {
  carrito = signal<CarritoItem[]>([]);
  total = signal<number>(0);

  constructor() {
    const guardado = localStorage.getItem('carrito');
    if (guardado) {
      this.carrito.set(JSON.parse(guardado));
    }
    
    effect(() => {
      const items = this.carrito();
      const nuevoTotal = items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
      this.total.set(nuevoTotal);
      localStorage.setItem('carrito', JSON.stringify(items));
    });
  }

  agregarAlCarrito(producto: any, cantidad: number = 1) {
    const items = this.carrito();
    const existe = items.find(item => item.id === producto.id);
    
    if (existe) {
      existe.cantidad += cantidad;
      this.carrito.set([...items]);
    } else {
      this.carrito.set([...items, {
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: cantidad,
        imagen: producto.imagen
      }]);
    }
  }

  eliminarDelCarrito(id: number) {
    const items = this.carrito().filter(item => item.id !== id);
    this.carrito.set(items);
  }

  actualizarCantidad(id: number, cantidad: number) {
    if (cantidad <= 0) {
      this.eliminarDelCarrito(id);
      return;
    }
    const items = this.carrito();
    const item = items.find(i => i.id === id);
    if (item) {
      item.cantidad = cantidad;
      this.carrito.set([...items]);
    }
  }

  vaciarCarrito() {
    this.carrito.set([]);
  }
}