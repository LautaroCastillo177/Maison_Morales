import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Productos } from '../../interface/Productos';
import { ProductService } from '../../servicios/product.service';
import { FavoritoService } from '../../servicios/favorito.service';

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contactos.component.html',
  styleUrls: ['./contactos.component.css']
})
export class ContactosComponent implements OnInit {

  productos: Productos[] = [];
  favoritos: Set<number> = new Set();
  carritoIds: number[] = [];
  cargando = true;
  error = '';
  productoSeleccionado: Productos | null = null;

  constructor(
    private productoService: ProductService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    this.cargarAlimentos();

    // Suscripción al carrito
    if (this.productoService.carrito$) {
      this.productoService.carrito$.subscribe(items => {
        this.carritoIds = items.map(p => p.producto.id);
      });
    }
  }

  // ✅ Cargar alimentos desde backend
  cargarAlimentos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (res: Productos[]) => {
        this.productos = Array.isArray(res) ? res : [];
        this.cargando = false;

        // Verificar favoritos desde backend
        this.productos.forEach(p => {
          if (p?.id != null) {
            this.favoritoService.esFavorito(p.id).subscribe({
              next: (esFav: boolean) => {
                if (esFav) this.favoritos.add(p.id);
              },
              error: err => {
                console.warn(`Error al verificar favorito para producto ${p.id}:`, err);
              }
            });
          }
        });
      },
      error: err => {
        console.error('Error al cargar alimentos:', err);
        this.error = 'No se pudieron cargar los alimentos.';
        this.cargando = false;
      }
    });
  }

  verDetalle(producto: Productos): void {
    this.productoSeleccionado = producto;
  }

  agregarAlCarrito(producto: Productos): void {
    if (!producto?.id) return;

    this.productoService.agregarAlCarrito(producto).subscribe({
      next: () => console.log(`Producto ${producto.id} agregado al carrito`),
      error: err => console.error(`Error al agregar al carrito:`, err)
    });
  }

  toggleFavorito(producto: Productos): void {
    if (!producto?.id) return;

    if (this.favoritos.has(producto.id)) {
      this.favoritoService.eliminarFavorito(producto.id).subscribe({
        next: () => {
          this.favoritos.delete(producto.id);
          console.log(`Producto ${producto.id} eliminado de favoritos`);
        },
        error: err => console.error(`Error al eliminar favorito:`, err)
      });
    } else {
      this.favoritoService.agregarFavorito(producto).subscribe({
        next: () => {
          this.favoritos.add(producto.id);
          console.log(`Producto ${producto.id} agregado a favoritos`);
        },
        error: err => console.error(`Error al agregar favorito:`, err)
      });
    }
  }
}
