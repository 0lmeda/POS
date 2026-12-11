export const formatReceipt = (receipt) => {
    let text = "";

    text += `${new Date(receipt.date).toLocaleString()}\n`;
    text += `Check #${receipt.id}\n`;
    text += `Cashier: ${receipt.employeeId}\n`;
    text += "--------------------------------\n";

    receipt.items.forEach(item => {
        const amount = item.price * item.quantity;

        text += `${item.quantity}x ${item.name} $${amount.toFixed(2)}\n`;
    });

    text += "--------------------------------\n";
    text += `Subtotal: $${receipt.subtotal.toFixed(2)}\n`;
    text += `Tax: $${receipt.tax.toFixed(2)}\n`;
    text += `Total: $${receipt.total.toFixed(2)}\n`;

    text += "--------------------------------\n";
    text += `Payment: ${receipt.paymentMethod.toUpperCase()}\n`;

    if (receipt.paymentMethod === "cash") {
        text += `Cash: $${receipt.cashReceived.toFixed(2)}\n`;
        text += `Change: $${receipt.change.toFixed(2)}\n`;
    }

    text += "\nThank you for your visit!\n";

    return text;
};