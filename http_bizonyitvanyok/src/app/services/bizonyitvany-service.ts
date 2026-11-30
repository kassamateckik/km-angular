import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Bizonyitvany, SendBizonyitvany } from "../../../models/bizonyitvany.model";

@Injectable({
    providedIn: "root" //root szinten legyen létrehozva (minen komponens lássa)
})
export class BizonyitvanyService {
    private readonly http = inject(HttpClient);
    private readonly apiURL = "http://172.22.1.193/api/v1/certificates";

    getAll(): Observable<Bizonyitvany[]> {
        return this.http.get<Bizonyitvany[]>(this.apiURL);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiURL}/${id}`);
    }

    addBizonyitvany(data:SendBizonyitvany): Observable<void> {
        return this.http.post<void>(this.apiURL, data);
    }
}
