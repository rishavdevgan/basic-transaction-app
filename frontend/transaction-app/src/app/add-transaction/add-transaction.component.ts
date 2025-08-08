import { Component, OnInit } from '@angular/core';
import { TransactionService } from "../services/transaction.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-add-transaction',
  templateUrl: './add-transaction.component.html',
  styleUrls: ['./add-transaction.component.css']
})
export class AddTransactionComponent implements OnInit {
  description = "";
  transactionType = "";
  amount = 0;
  debitAmount = 0;
  creditAmount = 0;
  errorMessage = "";

  constructor(private transactionService: TransactionService, private router: Router) { }

  ngOnInit(): void {
  }

  addTransaction() {
    if (this.transactionType == "DEBIT") {
      this.debitAmount = this.amount;
      this.creditAmount = 0;
    }
    if (this.transactionType == "CREDIT") {
      this.creditAmount = this.amount;
      this.debitAmount = 0;
    }
    this.transactionService.addTransaction(this.description, this.transactionType, this.debitAmount, this.creditAmount).subscribe({
      next: (res) => {
        this.router.navigate(["/transaction"]);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      }
    });
  }

  transactionList() {
    this.router.navigate(["/transaction"]);
  }

}
