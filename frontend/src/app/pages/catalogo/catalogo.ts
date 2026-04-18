import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductosService, Producto } from '../../services/productos';
import { CarritoService } from '../../services/carrito';
import { CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="catalogo-container">
      <h1> Catálogo de Videojuegos</h1>
      
      <div class="filtros">
        <input 
          type="text" 
          placeholder=" Buscar por nombre..." 
          (input)="filtrarProductos($event)"
          class="buscador"
        >
      </div>

      @if (productosFiltrados.length > 0) {
        <div class="productos-grid">
          @for (producto of productosFiltrados; track producto.id) {
            <div class="product-card">
              <img [src]="producto.imagen" [alt]="producto.nombre" class="product-img">
              <h3>{{ producto.nombre }}</h3>
              <p class="categoria">{{ producto.categoria }} | {{ producto.marca }}</p>
              <p class="precio">{{ producto.precio | currency:'USD':'symbol':'1.2-2' }}</p>
              <p class="stock"> Stock: {{ producto.stock }}</p>
              <div class="botones">
                <a [routerLink]="['/producto', producto.id]" class="btn-ver">Ver detalles</a>
                <button (click)="agregarAlCarrito(producto)" class="btn-carrito" [disabled]="producto.stock === 0">
                   Agregar
                </button>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="sin-productos">
          <p> No se encontraron productos</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .catalogo-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }
    h1 {
      text-align: center;
      margin-bottom: 2rem;
      color: #333;
    }
    .filtros {
      margin-bottom: 2rem;
      text-align: center;
    }
    .buscador {
      width: 100%;
      max-width: 400px;
      padding: 0.8rem;
      border: 1px solid #ddd;
      border-radius: 25px;
      font-size: 1rem;
    }
    .productos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }
    .product-card {
      background: white;
      border-radius: 10px;
      padding: 1rem;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s;
    }
    .product-card:hover {
      transform: translateY(-5px);
    }
    .product-img {
      width: 100%;
      height: 180px;
      object-fit: cover;
      border-radius: 8px;
    }
    h3 {
      margin: 0.5rem 0;
      font-size: 1.1rem;
    }
    .categoria {
      color: #666;
      font-size: 0.85rem;
    }
    .precio {
      color: #28a745;
      font-size: 1.3rem;
      font-weight: bold;
      margin: 0.5rem 0;
    }
    .stock {
      font-size: 0.8rem;
      color: #555;
    }
    .botones {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
    }
    .btn-ver {
      background: #667eea;
      color: white;
      padding: 0.5rem 1rem;
      text-decoration: none;
      border-radius: 5px;
      text-align: center;
      flex: 1;
    }
    .btn-carrito {
      background: #ff6b6b;
      color: white;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      flex: 1;
    }
    .btn-carrito:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .sin-productos {
      text-align: center;
      padding: 3rem;
      font-size: 1.2rem;
      color: #666;
    }
  `]
})
export class CatalogoComponent implements OnInit {
  private productosService = inject(ProductosService);
  private carritoService = inject(CarritoService);
  
  productosFiltrados: Producto[] = [];

  ngOnInit() {
    this.productosService.cargarProductos();
    setTimeout(() => {
      this.productosFiltrados = [...this.productosService.productos()];
    }, 500);
  }

  filtrarProductos(event: Event) {
    const termino = (event.target as HTMLInputElement).value.toLowerCase();
    const todos = this.productosService.productos();
    
    if (termino === '') {
      this.productosFiltrados = [...todos];
    } else {
      this.productosFiltrados = todos.filter(producto =>
        producto.nombre.toLowerCase().includes(termino) ||
        producto.categoria.toLowerCase().includes(termino) ||
        producto.marca.toLowerCase().includes(termino)
      );
    }
  }

  agregarAlCarrito(producto: Producto) {
    this.carritoService.agregarAlCarrito(producto, 1);
    alert(` ${producto.nombre} agregado al carrito`);
  }
}