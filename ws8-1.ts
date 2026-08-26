class paymantgateway {
    processPayment(amount: number): void {}
}
class creditcardpayment extends paymantgateway {
    processPayment(amount: number): void {
        console.log(`ชำระเงินด้วยบัตรเครดิต $${amount} บาท`);
    }
}
class paypalpayment extends paymantgateway {
    processPayment(amount: number): void {
        console.log(`เปลื่ยนไปชำระเงินด้วย PayPal กรุณาอย่าปิดแอพพลิเคชัน จนกว่าจะชำระเงินเสร็จสิ้น`);
    }
}
function ExecutePayment(payment: paymantgateway, amount: number){
    payment.processPayment(amount);
}
const paymant: paymantgateway[] = [new creditcardpayment(), new paypalpayment()];
paymant.forEach(payment =>{
    ExecutePayment(payment, 100);
}); 