let x = [];
let y = new Array(13,3,43,"Hello");

console.log(y)
 
let z = () =>  { console.log("Good God ")

}
y.push(z)

console.log(y)

console.log(y[4]())

y.push("World")
console.log(y)

y.pop()

y.unshift("Ayush")
console.log(y)

y.shift()   

console.log(y)

console.log(y.indexOf(43))
console.log(y.indexOf("Ayush"))  

console.log(y.includes("Hello"))

console.log(y.includes("Ayush"))


//SLICE

console.log(y)
y.push("Ayush","Prsahnt","Ram","RAjveer","SHivam","Priya","Fardeen","Grava","Ekata")
console.log(y)

y.splice(1,3)
console.log(y)

y.splice(3,0,"Rupes","Darsh")
console.log(y)

y.splice(10,4,"Rupes","Darsh")
console.log(y)

 for(let i=0;i<y.length;i++){
    console.log(i+"-"+y[i])
}

for(let st of y){
    console.log(st)
}

//For Each Loop

// y.forEach(function(value,index)){
//     console.log(value+"-"+index)
// }

let u =[11,22,333,44,55,6,66,77,88];

const n = u.map(num=>num*2)

console.log(n)

const m = u.map(function(num){
    return num*3;
})

console.log(m)

const v=u.map((num)=>{return num *2})
console.log(v)



