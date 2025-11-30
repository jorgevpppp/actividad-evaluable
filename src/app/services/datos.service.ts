import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, map, finalize, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface Dato {
  id: number;
  name: string;
  value: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class DatosService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  public loading$ = this.loadingSubject.asObservable();
  public error$ = this.errorSubject.asObservable();

  constructor(private http: HttpClient) {}

  fetchDatos(): Observable<Dato[]> {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    return this.http.get<any[]>(this.apiUrl).pipe(
      tap(users => {
        console.log('Datos recibidos:', users);
      }),
      map(users => this.transformUsuarios(users || [])),
      catchError(error => {
        const errorMessage = error?.message || 'Error al cargar los datos';
        this.errorSubject.next(errorMessage);
        return of([] as Dato[]);
      }),
      finalize(() => {
        this.loadingSubject.next(false);
      })
    );
  }

  // Convertir usuarios a formato de tabla
  transformUsuarios(usuarios: any[]): Dato[] {
    return usuarios.map((user, index) => ({
      id: user.id,
      name: user.name,
      value: user.id * 10, // Valor ficticio para el gráfico
      description: user.email
    }));
  }
}
