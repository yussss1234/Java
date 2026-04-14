function converti(){

    let input
    let continua = true

    while(continua){

        input = prompt("Inserisci il numero da convertire")

        if(input == null){

            return

        }

        if(input != "" && !isNaN(input)){

            continua = false

        }else{

            alert("Inserisci un valore numerico valido")

        }

    }

    let numeroDecimale = parseInt(input)
    let risultatoBinario = numeroDecimale.toString(2)
    alert("Il numero in binario e: " + risultatoBinario)

    continua = true

}