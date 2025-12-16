const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
console.log("1.1 HULK:", avengers[0]);

const avengers2 = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
avengers2[0] = "IRONMAN";
console.log("1.2 Primer elemento:", avengers2[0]);

const avengers3 = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
console.log("1.3 Longitud:", avengers3.length);  

const rickAndMortyCharacters = ["Rick", "Beth", "Jerry"];
rickAndMortyCharacters.push("Morty", "Summer");
console.log("1.4 Último:", rickAndMortyCharacters[rickAndMortyCharacters.length - 1]); 

const rickAndMortyCharacters2 = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
rickAndMortyCharacters2.pop();
console.log("1.5 Primero:", rickAndMortyCharacters2[0]);    
console.log("1.5 Último:", rickAndMortyCharacters2[rickAndMortyCharacters2.length - 1]);  

const rickAndMortyCharacters3 = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
rickAndMortyCharacters3.splice(1, 1);  
console.log("1.6 Array final:", rickAndMortyCharacters3);