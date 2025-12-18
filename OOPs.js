

const readline = require("readline-sync");


class BankAccount {
    constructor(accountNumber, accountHolderName, balance = 0) {
        this.accountNumber = accountNumber;
        this.accountHolderName = accountHolderName;
        this.balance = balance; 
    }

    deposit(amount) {
        if (amount <= 0) {
            console.log("Invalid deposit amount");
            return;
        }
        this.balance += amount;
        console.log("Amount deposited successfully");
    }

    withdraw(amount) {
        if (amount <= 0) {
            console.log("Invalid withdrawal amount");
            return;
        }
        if (amount > this.balance) {
            console.log("Insufficient balance");
            return;
        }
        this.balance -= amount;
        console.log("Amount withdrawn successfully");
    }

    getBalance() {
        return this.balance;
    }

    setBalance(amount) { 
        this.balance = amount;
    }

    displayAccountInfo() {
        console.log("Account Number :", this.accountNumber);
        console.log("Account Holder :", this.accountHolderName);
        console.log("Balance        :", this.balance);
    }

    calculateInterest() {
        console.log("No interest for this account type");
    }
}


class SavingsAccount extends BankAccount {
    constructor(accountNumber, name, balance, interestRate) {
        super(accountNumber, name, balance);
        this.interestRate = interestRate;
    }

    calculateInterest() {
        let interest = (this.getBalance() * this.interestRate) / 100;
        console.log("Interest Amount :", interest);
        this.deposit(interest);
    }
}

class CurrentAccount extends BankAccount {
    constructor(accountNumber, name, balance, overdraftLimit) {
        super(accountNumber, name, balance);
        this.overdraftLimit = overdraftLimit;
    }

    withdraw(amount) {
        if (amount <= 0) {
            console.log("Invalid withdrawal amount");
            return;
        }

        if (amount > this.getBalance() + this.overdraftLimit) {
            console.log("Overdraft limit exceeded");
            return;
        }

        this.setBalance(this.getBalance() - amount); 
        console.log("Amount withdrawn successfully");
    }

    displayAccountInfo() {
        super.displayAccountInfo();
        console.log("Overdraft Limit :", this.overdraftLimit);
    }
}


class FixedDepositAccount extends SavingsAccount {
    constructor(accountNumber, name, balance, interestRate, durationInMonths) {
        super(accountNumber, name, balance, interestRate);
        this.durationInMonths = durationInMonths;
    }

    calculateInterest() {
        let interest =
            (this.getBalance() * this.interestRate * this.durationInMonths) / (100 * 12);
        console.log("Fixed Deposit Interest :", interest);
        
    }

    withdraw() {
        console.log("Withdrawal not allowed before maturity");
    }
}


class Bank {
    constructor() {
        this.accounts = [];
    }

    createSavingsAccount(accNo, name, balance, rate) {
        this.accounts.push(new SavingsAccount(accNo, name, balance, rate));
        console.log("Savings account created");
    }

    createCurrentAccount(accNo, name, balance, overdraft) {
        this.accounts.push(new CurrentAccount(accNo, name, balance, overdraft));
        console.log("Current account created");
    }

    createFixedDepositAccount(accNo, name, balance, rate, duration) {
        this.accounts.push(
            new FixedDepositAccount(accNo, name, balance, rate, duration)
        );
        console.log("Fixed deposit account created");
    }

    findAccountByNumber(accNo) {
        return this.accounts.find(acc => acc.accountNumber === accNo);
    }

    depositToAccount(accNo, amount) {
        let acc = this.findAccountByNumber(accNo);
        if (acc) acc.deposit(amount);
        else console.log("Account not found");
    }

    withdrawFromAccount(accNo, amount) {
        let acc = this.findAccountByNumber(accNo);
        if (acc) acc.withdraw(amount);
        else console.log("Account not found");
    }

    showAccountDetails(accNo) {
        let acc = this.findAccountByNumber(accNo);
        if (acc) acc.displayAccountInfo();
        else console.log("Account not found");
    }

    calculateAccountInterest(accNo) {
        let acc = this.findAccountByNumber(accNo);
        if (acc) acc.calculateInterest();
        else console.log("Account not found");
    }
}


const bank = new Bank();
let choice;

console.log("Welcome to the Banking System");

do {
    console.log(`
1. Create Savings Account
2. Create Current Account
3. Create Fixed Deposit Account
4. Deposit Money
5. Withdraw Money
6. Show Account Details
7. Calculate Interest
0. Exit
`);

    choice = readline.questionInt("Enter your choice: ");

    switch (choice) {
        case 1:
            bank.createSavingsAccount(
                readline.question("Account Number: "),
                readline.question("Account Holder Name: "),
                readline.questionInt("Initial Balance: "),
                readline.questionInt("Interest Rate: ")
            );
            break;

        case 2:
            bank.createCurrentAccount(
                readline.question("Account Number: "),
                readline.question("Account Holder Name: "),
                readline.questionInt("Initial Balance: "),
                readline.questionInt("Overdraft Limit: ")
            );
            break;

        case 3:
            bank.createFixedDepositAccount(
                readline.question("Account Number: "),
                readline.question("Account Holder Name: "),
                readline.questionInt("Deposit Amount: "), 
                readline.questionInt("Interest Rate: "),
                readline.questionInt("Duration in Months: ")
            );
            break;

        case 4:
            bank.depositToAccount(
                readline.question("Account Number: "),
                readline.questionInt("Amount: ")
            );
            break;

        case 5:
            bank.withdrawFromAccount(
                readline.question("Account Number: "),
                readline.questionInt("Amount: ")
            );
            break;

        case 6:
            bank.showAccountDetails(
                readline.question("Account Number: ")
            );
            break;

        case 7:
            bank.calculateAccountInterest(
                readline.question("Account Number: ")
            );
            break;

        case 0:
            console.log("Thank you for using the Banking System");
            break;

        default:
            console.log("Invalid choice");
    }

} while (choice !== 0);