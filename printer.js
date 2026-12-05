import net from "net";


const printer = net.createConnection({
    host :"192.168.1.251",
    port: 9100
});

printer.on("connect", () =>{

    console.log("Connected to the printer");

    printer.write("\x1B\x40");
    printer.write("\x1B\x61\x01");
    printer.write("\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n");
    printer.write("Muelle 37 Stadium\n");
    printer.write("Esto es un test chief");
    printer.write("\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n");

    printer.write("\x1D\x56\x00");

    printer.end();
});

printer.on("error", (err) =>{
    console.error(err.message);
})