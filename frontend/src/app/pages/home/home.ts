import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';
import { CurrencyPipe, NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor, CurrencyPipe],
  template: `
    <div class="home">
      <div class="hero">
        <h1>Bienvenido a VideoJuegos Store</h1>
        <p>Los mejores videojuegos al mejor precio</p>
        <a routerLink="/catalogo" class="btn-primary">Ver Catálogo</a>
      </div>
      
      <div class="destacados">
        <h2> Productos Destacados</h2>
        <div class="productos-grid">
          <div class="product-card" *ngFor="let producto of productosService.productos().slice(0, 3)">
            <img [src]="producto.imagen" [alt]="producto.nombre" class="product-img">
            <h3>{{ producto.nombre }}</h3>
            <p class="precio">{{ producto.precio | currency:'USD':'symbol':'1.2-2' }}</p>
            <a [routerLink]="['/producto', producto.id]" class="btn-ver">Ver detalles</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home { min-height: 100vh; }
    .hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
      padding: 4rem 2rem;
    }
    .hero h1 { font-size: 3rem; margin-bottom: 1rem; }
    .btn-primary {
      background: #ff6b6b;
      color: white;
      padding: 0.8rem 2rem;
      border-radius: 5px;
      text-decoration: none;
      display: inline-block;
      margin-top: 1rem;
    }
    .destacados { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .productos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }
    .product-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 1rem;
      text-align: center;
      background: white;
    }
    .product-img { width: 100%; height: 150px; object-fit: cover; border-radius: 5px; }
    .precio { color: #28a745; font-size: 1.3rem; font-weight: bold; }
    .btn-ver {
      background: #667eea;
      color: white;
      padding: 0.5rem 1rem;
      text-decoration: none;
      border-radius: 5px;
      display: inline-block;
    }
  `]
})
export class HomeComponent implements OnInit {
  productosService = inject(ProductosService);
  
  ngOnInit() {
    this.productosService.cargarProductos();
  }
}
