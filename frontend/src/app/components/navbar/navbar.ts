import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CarritoService } from '../../services/carrito';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <a routerLink="/"> VideoJuegos Store</a>
      </div>
      <div class="nav-links">
        <a routerLink="/" routerLinkActive="active">Inicio</a>
        <a routerLink="/catalogo" routerLinkActive="active">Catálogo</a>
        <a routerLink="/agregar-producto" routerLinkActive="active">Agregar Producto</a>
        <a routerLink="/contacto" routerLinkActive="active">Contacto</a>
        <a routerLink="/carrito" routerLinkActive="active" class="carrito-link">
           Carrito 
          <span class="carrito-count" *ngIf="carritoService.carrito().length > 0">
            {{ carritoService.carrito().length }}
          </span>
        </a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #1a1a2e;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: white;
    }
    .nav-brand a {
      color: white;
      font-size: 1.5rem;
      font-weight: bold;
      text-decoration: none;
    }
    .nav-links {
      display: flex;
      gap: 1.5rem;
    }
    .nav-links a {
      color: #ccc;
      text-decoration: none;
      transition: color 0.3s;
    }
    .nav-links a:hover, .nav-links a.active {
      color: #ff6b6b;
    }
    .carrito-link {
      position: relative;
    }
    .carrito-count {
      background: #ff6b6b;
      border-radius: 50%;
      padding: 0.2rem 0.5rem;
      font-size: 0.7rem;
      margin-left: 0.3rem;
    }
  `]
})
export class NavbarComponent {
  carritoService = inject(CarritoService);
}
