// let user = {
//     name : "Rahul",
//     age  : 22 ,
//     address : {
//         pincode : 273014 ,
//         city : "Gorkhpur"
// }
// };

// console.log(user.address.pincode);
// console.log(user.address.city)
// console.log(user.address?.state);\

// let user = {
//     name : "Rahul" ,
//     age : 22 ,
//     address : {
//     permanent : {
//             pincode : 273207,
//             city : "Gorkhpur"
//                 },
//         temporary : {
//             pincode: 24890,
//             city : "meerut "

//                 }
//             }
//             };

// Optional Chaining
// console.log(user.address.permanent?.pincode)
// console.log(user.address.permanent.state)
// console.log(user.address.permanent.pincode)
// console.log(user.address.permanent?.state)
// // Nullish Colaescing
// console.log(user.address.permanent?.state ?? "State does not exist in address")
// console.log(user.address.permanent?.state || "State does not exist in address")
// OBject To String
// const response = JSON.stringify(user);
// //JSON STRING
// console.log(response)
// //String to object
// const oldData = JSON.parse(response)
// //JSON Object
// console.log(oldData)

// let user1 = {...user};
// console.log(user1)

// user.address.permanent = 765341 ;
// console.log(user)
// console.log(user1)
// Deep Copy
// let user1 =  JSON.parse(JSON.stringify(user));
// user1.address.permanent = 765341 ;
// console.log(user)
// console.log(user1)



const user = [
    { name : "Aryan", roll : 32},
    { name : "Fardeen " , roll:34},
    { name : "Mohit " , roll: 24}
]
 let names = user.map(x=>x.name)
console.log(names)


user.map (u => console.log(u.name))


const serach = "Mohit";

const result = user.filter(user => 
      user.name.toLowerCase().includes(serach.toLowerCase())
)
console.log(result)


let UpdateUser = user.filter( u => u.roll != 34 )
console.log(UpdateUser)

const newUsers = user.map(user => user.roll == 24 ? {...user , roll :21} : user)
console.log(newUsers)

const new1 = user.map( user => {let u = {...user ,  roll: user.roll +10  }
    return u ;}
 ) ;
console.log(new1)



