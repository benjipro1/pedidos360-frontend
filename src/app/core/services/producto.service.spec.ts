import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductoService } from './producto.service';
import { environment } from '../../../environments/environment';

describe('ProductoService', () => {
  let servicio: ProductoService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    servicio = TestBed.inject(ProductoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('lista los productos desde la URL base de la API', () => {
    servicio.listar().subscribe((productos) => expect(productos.length).toBe(1));

    const peticion = http.expectOne(`${environment.apiBaseUrl}/productos`);
    expect(peticion.request.method).toBe('GET');
    peticion.flush([{ id: 1, nombre: 'Teclado', descripcion: null, precio: 1, stock: 1, activo: true }]);
  });

  it('elimina un producto con DELETE sobre su id', () => {
    servicio.eliminar(7).subscribe();

    const peticion = http.expectOne(`${environment.apiBaseUrl}/productos/7`);
    expect(peticion.request.method).toBe('DELETE');
    peticion.flush(null, { status: 204, statusText: 'No Content' });
  });
});
