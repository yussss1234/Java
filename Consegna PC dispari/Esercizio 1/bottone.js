let secondiCorrenti = 0

function aggiornaTempo(){

    let bottone = document.getElementById("bottone")
    let ora = new Date()

    h = ora.getHours().toString()
    m = ora.getMinutes().toString()
    s = ora.getSeconds().toString()

    secondiCorrenti = ora.getSeconds()

    bottone.textContent = h + ":" + m + ":" + s

    if(secondiCorrenti % 3 == 0){

        bottone.style.backgroundColor = "red"
        
    }else{

        bottone.style.backgroundColor = ""
        
    }

    let intervallo = Math.random() * (2000 - 1) + 1
    setTimeout(aggiornaTempo, intervallo)
    
}

function gioca(){

    aggiornaTempo()

}

function controlla(){

    if(secondiCorrenti % 3 == 0){

        alert("Hai vinto")
        
    }

}

