const readline = require("readline");

const terminal = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

terminal.question("Masukkan jumlah perulangan: ", function(jumlahPerulangan){
  jumlahPerulangan = parseInt(jumlahPerulangan);

  for (let i= 1; i<= jumlahPerulangan; i++){
    let baris = "";
    for (let j= 1; j<= i; j++) {
      baris += "*";
    }

    console.log(baris);
  }
  
  terminal.close();
});