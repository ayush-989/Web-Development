let products=[
    {name:"Laptop",price:40000},
    {name:"Desktop",price:35000},
    {name:"Mobile",price:25000}
]

console.log(products)

let pro = products.find(products => products.price>30000)
    console.log(pro)

let pro1 = products.filter(products => products.price>30000)
    console.log(pro1)   

    let pro2 = products.findIndex(products => products.price>30000)
    console.log(pro2)   

let y = [43,11,22,34,44,55,66,77,88];

console.log(y)
// if any of the follow
let result = y.some(value => value%5===0)
console.log(result)
// if all of the follow
let result2 = y.every(value => value%5===0)
console.log(result2)

let res = products.reduce((sum,product)=>sum+product.price,0)
console.log(res )

let res2 = y.sort((a,b)=>a-b)
console.log(res2)

let res3 = products.sort((a,b)=>a.price-b.price)
console.log(res3)