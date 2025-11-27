export interface Productos {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  marca: string;
  modelo?: string;
  envase: string;
  color?: string;
  material?: string;
  capacidad?: string;
  dimensiones?: string;
  peso?: string;
  stock: number;
  precio: number;
  descuento?: number;
  disponibilidad: boolean;
  imagen: string;
  destacado?: boolean;
  fechaIngreso?: Date;
  origen?: string;
  garantia?: string;
  etiquetas?: string[];
}
