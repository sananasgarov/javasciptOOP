class BankAccount {
  constructor(account_number, balance) {
    this.account_number = account_number;
    this.balance = balance;
  }
  deposit(amount) {
    this.balance += amount;
    console.log(this.balance);
  }
  withdraw(amount) {
    if (amount > this.balance) {
      console.log("balance not enough");
      console.log(this.balance);
    } else {
      this.balance -= amount;
      console.log(this.balance);
    }
  }
}
const dep = new BankAccount(32, 3000);
dep.deposit(31000);
dep.withdraw(33333333);
