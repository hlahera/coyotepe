export type EstadoEquipo =
  | 'excelente'
  | 'bueno'
  | 'regular'
  | 'reparacion'
  | 'fuera_servicio';

export type CategoriaArticulo =
  | 'tiendas'
  | 'luminaria'
  | 'botas'
  | 'camara'
  | 'mochilas'
  | 'ropa'
  | 'cocina'
  | 'botiquin'
  | 'navegacion'
  | 'otros';

export type Articulo = {
  id: string;
  nombre: string;
  cantidad: number;
  categoria: CategoriaArticulo;
  marca: string;
  donadoPor: string;
  estado: EstadoEquipo;
  anioAdquisicion: string;
  notas: string;
  creadoEn: string;
};

export type Participante = {
  id: string;
  nombre: string;
  activo: boolean;
  creadoEn: string;
};

export type Cuota = {
  id: string;
  participanteId: string;
  mes: number;
  anio: number;
  monto: number;
  notas: string;
  actualizadoEn: string;
};

export type Nota = {
  id: string;
  titulo: string;
  contenido: string;
  creadoEn: string;
  actualizadoEn: string;
};
