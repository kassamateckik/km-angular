import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Traktor, TraktorPayload } from '../models/traktor.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn : "root"
})
export class TractorService {
    private readonly apiUrl = "http://172.22.1.193/api/v1/tractors";
    protected readonly http = inject(HttpClient);

    osszesTraktor() : Observable<Traktor[]>{
        return this.http.get<Traktor[]>(this.apiUrl);
    }

    torlesTraktor(id:number) : Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    beszurTraktor(payload:TraktorPayload) : Observable<Traktor> {
        return this.http.post<Traktor>(this.apiUrl, payload);
    }

    modositTraktor(traktor:Traktor) : Observable<Traktor> {
        return this.http.put<Traktor>(`${this.apiUrl}/${traktor.id}`, traktor)
    }
}
