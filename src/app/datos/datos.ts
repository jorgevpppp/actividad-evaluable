import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgChartsModule } from 'ng2-charts';
import { DatosService, Dato } from '../services/datos.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-datos',
  standalone: true,
  imports: [CommonModule, HttpClientModule, NgChartsModule],
  templateUrl: './datos.html',
  styleUrls: ['./datos.css'],
  providers: [DatosService]
})
export class DatosComponent implements OnInit, OnDestroy {
  datos: Dato[] = [];
  loading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  // Gráfico
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Valores',
        data: [],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1
      }
    ]
  };

  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  constructor(private datosService: DatosService) {}

  ngOnInit(): void {
    // Suscribirse al estado de carga
    this.datosService.loading$
      .pipe(takeUntil(this.destroy$))
      .subscribe(loading => this.loading = loading);

    // Suscribirse a errores
    this.datosService.error$
      .pipe(takeUntil(this.destroy$))
      .subscribe(error => this.error = error);

    // Cargar datos (la API ya devuelve Dato[] tras transformUsuarios en el servicio)
    this.datosService.fetchDatos()
      .pipe(takeUntil(this.destroy$))
      .subscribe((datos: Dato[]) => {
        this.datos = datos;
        this.updateChart();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  updateChart(): void {
    this.barChartData.labels = this.datos.map(d => d.name);
    this.barChartData.datasets![0].data = this.datos.map(d => d.value);
  }
}
