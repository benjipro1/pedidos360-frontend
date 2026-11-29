import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { roleGuard } from './role-guard';
import { Auth } from '../services/auth';
import { Rol } from '../models/rol';

function ejecutarGuard(rolesDelUsuario: Rol[]) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      { provide: Auth, useValue: { hasRole: (rol: Rol) => rolesDelUsuario.includes(rol) } },
    ],
  });
  return TestBed.runInInjectionContext(() =>
    roleGuard('Admin')({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
  );
}

describe('roleGuard', () => {
  it('permite el acceso cuando el usuario tiene el rol', () => {
    expect(ejecutarGuard(['Admin'])).toBe(true);
  });

  it('redirige a /sin-permiso cuando el usuario no tiene el rol', () => {
    const resultado = ejecutarGuard(['Cliente']);

    expect(resultado).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(resultado as UrlTree)).toBe('/sin-permiso');
  });
});
