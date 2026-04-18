import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductosService, Producto } from '../../services/productos';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-agregar-producto',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  template: `
    <div class="agregar-container">
      <h2>Agregar Nuevo Producto</h2>
      
      <form [formGroup]="productoForm" (ngSubmit)="onSubmit()" class="producto-form">
        <div class="form-group">
          <label>Nombre del producto *</label>
          <input type="text" formControlName="nombre" placeholder="Ej: God of War Ragnarök">
          <div class="error" *ngIf="productoForm.get('nombre')?.invalid && productoForm.get('nombre')?.touched">
            El nombre es requerido
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Categoría *</label>
            <select formControlName="categoria">
              <option value="">Selecciona...</option>
              <option value="Aventura">Aventura</option>
              <option value="Acción">Acción</option>
              <option value="Deportes">Deportes</option>
              <option value="Estrategia">Estrategia</option>
              <option value="RPG">RPG</option>
            </select>
            <div class="error" *ngIf="productoForm.get('categoria')?.invalid && productoForm.get('categoria')?.touched">
              La categoría es requerida
            </div>
          </div>

          <div class="form-group">
            <label>Marca *</label>
            <input type="text" formControlName="marca" placeholder="Ej: Sony, Nintendo">
            <div class="error" *ngIf="productoForm.get('marca')?.invalid && productoForm.get('marca')?.touched">
              La marca es requerida
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Precio (USD) *</label>
            <input type="number" formControlName="precio" step="0.01" placeholder="0.00">
            <div class="error" *ngIf="productoForm.get('precio')?.invalid && productoForm.get('precio')?.touched">
              Precio válido requerido (mayor a 0)
            </div>
          </div>

          <div class="form-group">
            <label>Stock *</label>
            <input type="number" formControlName="stock" placeholder="0">
            <div class="error" *ngIf="productoForm.get('stock')?.invalid && productoForm.get('stock')?.touched">
              Stock válido requerido
            </div>
          </div>
        </div>

        <div class="form-group">
          <label>URL de la imagen</label>
          <input type="text" formControlName="imagen" placeholder="https://...">
        </div>

        <div class="form-group">
          <label>Descripción</label>
          <textarea formControlName="descripcion" rows="4" placeholder="Descripción del producto..."></textarea>
        </div>

        <div class="form-group checkbox">
          <label>
            <input type="checkbox" formControlName="disponible">
            Producto disponible para la venta
          </label>
        </div>

        <div class="botones">
          <button type="submit" [disabled]="productoForm.invalid" class="btn-guardar">
             Guardar Producto
          </button>
          <button type="button" (click)="resetForm()" class="btn-limpiar">
             Limpiar Formulario
          </button>
        </div>
      </form>

      <div class="mensaje-exito" *ngIf="mensajeExito">
         {{ mensajeExito }}
      </div>
    </div>
  `,
  styles: [`
    .agregar-container {
      max-width: 700px;
      margin: 2rem auto;
      padding: 2rem;
      background: white;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    h2 {
      text-align: center;
      margin-bottom: 2rem;
      color: #333;
    }
    .producto-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
    }
    label {
      font-weight: bold;
      margin-bottom: 0.5rem;
      color: #555;
    }
    input, select, textarea {
      padding: 0.8rem;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 1rem;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #667eea;
    }
    .checkbox {
      flex-direction: row;
      align-items: center;
      gap: 0.5rem;
    }
    .checkbox input {
      width: auto;
    }
    .error {
      color: #ff6b6b;
      font-size: 0.8rem;
      margin-top: 0.3rem;
    }
    .botones {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }
    .btn-guardar {
      background: #28a745;
      color: white;
      padding: 0.8rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      flex: 1;
      font-size: 1rem;
    }
    .btn-guardar:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .btn-limpiar {
      background: #6c757d;
      color: white;
      padding: 0.8rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      flex: 1;
    }
    .mensaje-exito {
      margin-top: 1rem;
      padding: 1rem;
      background: #d4edda;
      border-radius: 8px;
      text-align: center;
      color: #155724;
    }
    @media (max-width: 600px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AgregarProductoComponent {
  private fb = inject(FormBuilder);
  private productosService = inject(ProductosService);
  private router = inject(Router);
  
  mensajeExito = '';

  productoForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    categoria: ['', Validators.required],
    marca: ['', Validators.required],
    precio: ['', [Validators.required, Validators.min(0.01)]],
    stock: ['', [Validators.required, Validators.min(0)]],
    imagen: [''],
    descripcion: [''],
    disponible: [true]
  });

  onSubmit() {
    if (this.productoForm.valid) {
      const nuevoProducto: Producto = this.productoForm.value;
      
      this.productosService.crearProducto(nuevoProducto).subscribe({
        next: (response) => {
          this.mensajeExito = `Producto "${nuevoProducto.nombre}" creado exitosamente`;
          this.resetForm();
          setTimeout(() => {
            this.mensajeExito = '';
            this.router.navigate(['/catalogo']);
          }, 2000);
        },
        error: (err) => {
          console.error('Error creando producto:', err);
          alert('Hubo un error al crear el producto');
        }
      });
    }
  }

  resetForm() {
    this.productoForm.reset({
      nombre: '',
      categoria: '',
      marca: '',
      precio: '',
      stock: '',
      imagen: '',
      descripcion: '',
      disponible: true
    });
  }
}