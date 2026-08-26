export{};
abstract class PaymentGateway {
    protected tid: string;
    constructor(protected amount : number) {
        this.tid = "txn-" + Math.floor(1000+Math.random() * 9000);
    }
    abstract processPayment(): boolean;
    printreceipt(success: boolean): void {
        if (success) {
            console.log(`Payment of $${this.amount} was successful. Transaction ID: ${this.tid}`);
        } else {
            console.log(`Payment of $${this.amount} failed. Please try again.`);
        }
    }
}
class CreditCardPayment extends PaymentGateway {
    constructor(protected amount: number, private cardNumber: string) {
        super(amount);
    }
    processPayment(): boolean {
        if (this.cardNumber.length === 16) {
            console.log(`ชำระเงินด้วยบัตรเครดิต  ชาร์จเงิน $${this.amount} จากบัตรเลขท้าย ${this.cardNumber.slice(-4)}`);
            return true;
        } else {
            console.log(`ชำระเงินด้วยบัตรเครดิตไม่สำเร็จ: เลขบัตรไม่ถูกต้อง`);
            return false;
        }
    }
}
class PromptPayPayment extends PaymentGateway {
    constructor(protected amount: number, private promptPayId: string) {
        super(amount);
    }
    processPayment(): boolean {
        if (this.promptPayId.length === 10 || this.promptPayId.length === 13) {
            console.log(`ชำระเงินด้วย PromptPay  โอนเงิน $${this.amount} ผ่านหมายเลขพร้อมเพย์ ${this.promptPayId}`);
            return true;
        } else {
            console.log(`ชำระเงินด้วย PromptPay ไม่สำเร็จ: หมายเลขพร้อมเพย์ไม่ถูกต้อง`);
            return false;
        }
    }
}
const payment: PaymentGateway[] = [
    new CreditCardPayment(100, "1234567890123456"),
    new CreditCardPayment(200, "987654321"),
    new PromptPayPayment(300, "0812345678"),
    new PromptPayPayment(50, "12345"),
];

payment.forEach(payment => {
    payment.printreceipt(payment.processPayment());
    console.log("--------------------------------------------------");
});