import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lane, LaneRequest } from '../models/lane.model';

@Injectable({ providedIn: 'root' })
export class LaneService {
  private readonly apiUrl = '/api/lanes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Lane[]> {
    return this.http.get<Lane[]>(this.apiUrl);
  }

  getById(id: number): Observable<Lane> {
    return this.http.get<Lane>(`${this.apiUrl}/${id}`);
  }

  create(payload: LaneRequest): Observable<Lane> {
    return this.http.post<Lane>(this.apiUrl, payload);
  }

  update(id: number, payload: LaneRequest): Observable<Lane> {
    return this.http.put<Lane>(`${this.apiUrl}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
