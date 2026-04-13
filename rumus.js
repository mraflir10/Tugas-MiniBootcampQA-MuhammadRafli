// Fungsi kalkulator
export function kalkulator(angka1, angka2, operator) {

    // Pesan apabila input user bukan angka
    if (Number.isNaN(angka1) || Number.isNaN(angka2)) {
    return "Input harus berupa angka!";
    }

    switch (operator) {
        case "+":
            return angka1 + angka2;

        case "-":
            return angka1 - angka2;

        case "*":
            return angka1 * angka2;

        case "/":
            // Hasil akan infinity jika angka dibagi dengan angka 0
            if (angka2 === 0) {
                return Infinity;
            }
            return angka1 / angka2;
        
        // Pesan apabila user memasukkan operator yang tidak valid
        default:
            return "Operator tidak valid!";

    }

}