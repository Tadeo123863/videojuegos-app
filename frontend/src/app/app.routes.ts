import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CatalogoComponent } from './pages/catalogo/catalogo';
import { DetalleProductoComponent } from './pages/detalle-producto/detalle-producto';
import { AgregarProductoComponent } from './pages/agregar-producto/agregar-producto';
import { CarritoComponent } from './pages/carrito/carrito';
import { ContactoComponent } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'producto/:id', component: DetalleProductoComponent },
  { path: 'agregar-producto', component: AgregarProductoComponent },
  { path: 'carrito', component: CarritoComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: '**', redirectTo: '' }
];