const prompt = require ("prompt-sync")();

function addition (a,b){
    return a+b;
}
function soustraction (a,b) {
    return a-b;
}
function multiplication(a,b){
    return a*b;
}
function division(a,b) {
        return a/b;
}
function puissance(a,b) {
    let r=1;
    for (let i = 1; i <= b; i++) {
        r=r*a;
    }
    return r;
}
function racine(a) {
    let r;
    r=Math.sqrt(a);
    return r;
}
function factorielle (a) {
    let r=1;
    for (let i = 1; i <= a; i++) {
         r = r*i;
    }
    return r;
}
function stocker(a) {
    let t=[];
    t.push(a);
    consulter(t)
}
function consulter(t) {
    if (t.length!=0) {
    let h=prompt("Afficher l'historique?(oui/non): ")
    if(h=="oui"){
        console.log(t)
     }
    } 
}

let d 
do {
        let result,num1,num2; 
        console.log("=====================================");
        console.log("====   Multiplication tapez : *  ====");
        console.log("====   Addition       tapez : +  ====");
        console.log("====   Division       tapez : /  ====");
        console.log("====   Soustraction   tapez : -  ====");
        console.log("====   Puissance      tapez : p  ====");
        console.log("====   Racine carrée  tapez : r  ====");
        console.log("====   Factorielle    tapez : f  ====");
        console.log("=====================================");
        let op=prompt("Veuillez entrer l'operation : ");

        switch (op) {
            case "*":
                 num1=+prompt("Entrer le premier nombre : ");
                 num2=+prompt("Entrer le 2eme nombre : ");
                 result = multiplication(num1,num2);
                 console.log(result);
                break;
            case "+":
                 num1=+prompt("Entrer le premier nombre : ");
                 num2=+prompt("Entrer le 2eme nombre : ");                
                 result = addition(num1,num2);
                 console.log(result);
                break;
            case "-":
                 num1=+prompt("Entrer le premier nombre : ");
                 num2=+prompt("Entrer le 2eme nombre : ");                
                 result = soustraction(num1,num2);
                 console.log(result);
                break;                
            case "/":
                 num1=+prompt("Entrer le premier nombre : ");
                 num2=+prompt("Entrer le 2eme nombre : ");                
                if (num2!=0) {
                    result = division(num1,num2);
                    console.log(result);
                } else {
                    console.log("le divisaur doit être différent de zero !");
                }
                break;
            case "p":
                 num1=+prompt("Entrer le  nombre : ");
                 num2=+prompt("Entrer l'exposant : ");                
                 result = puissance(num1,num2);
                 console.log(result);
                break;   
            case "r":
                 num1=+prompt("Entrer le nombre : ");               
                 result = racine(num1);
                 console.log(result);
                break;  
            case "f":
                 num1=+prompt("Entrer le nombre : "); 
                 if (num1>0) {
                     result = factorielle(num1);
                     console.log(result);
                 } else  {
                    console.log("Le nombre doit etre positif")
                 }              

                break;                                                    
            default:
                console.log("Veuillez entrer une opération valide ");
                break;
        }
          d = prompt("Voulez-vous Continuer ? (oui/non) : ");
        stocker(result)
    
} while (d === "oui");




