import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductosService, Producto } from '../../services/productos';
import { CarritoService } from '../../services/carrito';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, FormsModule],
  template: `
    @if (producto) {
      <div class="detalle-container">
        <div class="detalle-card">
          <div class="detalle-imagen">
            <img [src]="producto.imagen" [alt]="producto.nombre">
          </div>
          <div class="detalle-info">
            <h1>{{ producto.nombre }}</h1>
            <p class="categoria">{{ producto.categoria }} | {{ producto.marca }}</p>
            <p class="precio">{{ producto.precio | currency:'USD':'symbol':'1.2-2' }}</p>
            <p class="stock"> Stock disponible: {{ producto.stock }} unidades</p>
            <p class="descripcion">{{ producto.descripcion }}</p>
            @if (producto.disponible) {
              <p class="disponibilidad"> Disponible para compra</p>
            } @else {
              <p class="no-disponible"> No disponible actualmente</p>
            }
            
            <div class="cantidad">
              <label>Cantidad:</label>
              <input type="number" [(ngModel)]="cantidad" min="1" [max]="producto.stock" class="input-cantidad">
            </div>
            
            <div class="botones">
              <button (click)="agregarAlCarrito()" class="btn-carrito" [disabled]="producto.stock === 0 || !producto.disponible">
                 Agregar al Carrito ({{ cantidad }})
              </button>
              <a routerLink="/catalogo" class="btn-volver">← Volver al Catálogo</a>
            </div>
          </div>
        </div>
      </div>
    } @else {
      <div class="cargando">
        <p>Cargando producto...</p>
      </div>
    }
  `,
  styles: [`
    .detalle-container {
      max-width: 1000px;
      margin: 2rem auto;
      padding: 1rem;
    }
    .detalle-card {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    .detalle-imagen img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .detalle-info {
      padding: 2rem;
    }
    h1 {
      margin-bottom: 0.5rem;
      color: #333;
    }
    .categoria {
      color: #666;
      margin-bottom: 1rem;
    }
    .precio {
      color: #28a745;
      font-size: 2rem;
      font-weight: bold;
      margin: 1rem 0;
    }
    .stock {
      margin: 0.5rem 0;
    }
    .descripcion {
      margin: 1rem 0;
      line-height: 1.6;
      color: #555;
    }
    .disponibilidad {
      color: #28a745;
      font-weight: bold;
    }
    .no-disponible {
      color: #ff6b6b;
      font-weight: bold;
    }
    .cantidad {
      margin: 1rem 0;
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .input-cantidad {
      width: 80px;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    .botones {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 1.5rem;
    }
    .btn-carrito {
      background: #ff6b6b;
      color: white;
      padding: 0.8rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1.1rem;
    }
    .btn-carrito:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .btn-volver {
      background: #667eea;
      color: white;
      padding: 0.8rem;
      text-decoration: none;
      border-radius: 8px;
      text-align: center;
    }
    .cargando {
      text-align: center;
      padding: 3rem;
      font-size: 1.2rem;
    }
    @media (max-width: 768px) {
      .detalle-card {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DetalleProductoComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productosService = inject(ProductosService);
  private carritoService = inject(CarritoService);
  
  producto: Producto | null = null;
  cantidad: number = 1;

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.productosService.getProductoById(Number(id)).subscribe({
        next: (data) => {
          this.producto = data;
        },
        error: (err) => {
          console.error('Error cargando producto:', err);
        }
      });
    }
  }

  agregarAlCarrito() {
    if (this.producto) {
      this.carritoService.agregarAlCarrito(this.producto, this.cantidad);
      alert(` ${this.producto.nombre} (x${this.cantidad}) agregado al carrito`);
    }
  }
}