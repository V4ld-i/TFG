import { Injectable } from '@angular/core';

export type Rol = 'ADMIN' | 'TRABAJADOR' | 'CONSULTOR';

@Injectable({ providedIn: 'root' })
export class Auth {
  // Simulación: se sustituirá por una petición HTTP al backend
  login(usuario: string, password: string): Promise<Rol | null> {
    if (usuario === 'admin' && password === '1234') return Promise.resolve('ADMIN');
    return Promise.resolve(null);
  }
}
