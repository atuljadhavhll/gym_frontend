import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = 'http://localhost:8080/api/transactions';

  constructor(private http: HttpClient) {}

  createTransaction(memberId: number, amount: number): Observable<TransactionService> {
    return this.http.post<TransactionService>(`${this.apiUrl}/${memberId}?amount=${amount}`, {});
  }
}
