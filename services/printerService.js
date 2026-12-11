import net from "node:net";

export const printReceipt = (receipt) => {
    return new Promise((resolve, reject) => {

        const printer = net.createConnection({
            host: "192.168.1.251",
            port: 9100
        });

        printer.on("connect", () => {
            console.log("Connected to printer");

            printer.write("\x1B\x40"); // Initialize
            printer.write("\x1B\x61\x01"); // Center align

            printer.write(receipt);

            printer.write("\n\n\n");
            printer.write("\x1D\x56\x00"); // Cut paper

            printer.end(() => {
                resolve();
            });
        });

        printer.on("error", (error) => {
            reject(error);
        });

        printer.setTimeout(1000, () => {
            printer.destroy(new Error("Printer connection timed out"));
        });
    });
};