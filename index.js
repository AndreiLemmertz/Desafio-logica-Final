let nome = "Finn"
let idade = 16
let classe = "Aventureiro"
  
  let Heroi = {
    nome: nome, 
    idade: idade, 
    classe: classe}

if (classe === "Aventureiro"){
 console.log ("O " + classe + " Atacou usando espada ")
}
else if (classe === "Mago"){
 console.log ("O " + classe + " Atacou usando magia ")
}
else if (classe === "Monge"){
 console.log ("O " + classe + " Atacou usando Artes marciais ")
}
else if (classe === "Ninja"){
 console.log ("O " + classe + " Atacou usando shuriken ")
}

  console.log(nome, idade, classe)
  console.log(Heroi)
