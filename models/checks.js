export class Check{
    constructor(id, checkItems,checkAmount,employeeId, paymentMethod){
        this.id = id;
        this.employeeId = employeeId;
        this.date = new Date();
        this.items = checkItems;
        this.subtotal = checkAmount.subtotal;
        this.tax = checkAmount.tax;
        this.total = checkAmount.total;
        this.paymentMethod = paymentMethod;
        if(paymentMethod === 'cash'){
            this.cashReceived = checkAmount.cashReceived;
            this.change = checkAmount.change;
        }
        

    }
}