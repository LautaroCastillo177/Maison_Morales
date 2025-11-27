import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../servicios/product.service';
import { CarritoService } from '../../servicios/carrito.service'; // 👈 importar servicio real

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ofertas.component.html',
  styleUrls: ['./ofertas.component.css']
})
export class OfertasComponent implements OnInit {

  ofertas: any[] = [];
  cargando = false;
  error: string | null = null;

  favoritos: Set<number> = new Set();

  constructor(
    private productService: ProductService,
    private carritoService: CarritoService // 👈 inyectar servicio
  ) {}

  ngOnInit(): void {
    this.cargarOfertas();
  }

  cargarOfertas() {
    this.cargando = true;
    this.productService.obtenerOfertas().subscribe({
      next: (res) => {
        this.ofertas = res;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error cargando ofertas';
        console.error(err);
        this.cargando = false;
      }
    });
  }

  // ✅ Ahora sí agrega al carrito usando el servicio real
  agregarAlCarrito(oferta: any) {
    if (!oferta?.id) {
      console.warn('⚠️ Oferta indefinida al agregar al carrito');
      return;
    }

    this.carritoService.agregarAlCarrito(oferta).subscribe({
      next: () => {
        console.log(`✅ Producto ${oferta.id} agregado al carrito desde ofertas`);
        alert(`Producto "${oferta.nombre}" agregado al carrito`);
      },
      error: (err) => {
        console.error('❌ Error al agregar al carrito desde ofertas:', err);
        alert('No se pudo agregar el producto al carrito. Intenta nuevamente.');
      }
    });
  }

  toggleFavorito(oferta: any) {
    if (this.favoritos.has(oferta.id)) {
      this.favoritos.delete(oferta.id);
      console.log(`Oferta ${oferta.id} eliminada de favoritos`);
    } else {
      this.favoritos.add(oferta.id);
      console.log(`Oferta ${oferta.id} agregada a favoritos`);
    }
  }
}
