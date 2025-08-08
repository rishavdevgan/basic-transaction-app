import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = "http://localhost:3001/api";

  constructor(private http: HttpClient) { }

  getTransactions(): Observable<any> {
    return this.http.get(`${this.apiUrl}/transaction`, {});
  }

  addTransaction(description: string, transactionType: string, debitAmount: number, creditAmount: number) {
    // console.log(description, transactionType, debitAmount, creditAmount)
    return this.http.post(`${this.apiUrl}/transaction`, { description, transactionType, debitAmount, creditAmount });
  }
}
