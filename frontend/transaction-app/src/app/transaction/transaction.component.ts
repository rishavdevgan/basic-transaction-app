import { Component, OnInit } from '@angular/core';
import { TransactionService } from "../services/transaction.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.css']
})
export class TransactionComponent implements OnInit {

  constructor(private transactionService: TransactionService, private router: Router) { }
  transactionData: any = [];

  ngOnInit(): void {
    this.getAllTransactions();
  }

  getAllTransactions() {
    this.transactionService.getTransactions().subscribe({
      next: (res) => {
        this.transactionData = res;
      },
      error: (err) => {

      }
    });
  }

  addTransaction() {
    this.router.navigate(["/addTransaction"]);
  }

}
