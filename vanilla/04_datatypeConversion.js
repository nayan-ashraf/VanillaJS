let score = "33"

// console.log(typeof score)

let valueInNumber = Number(score);
// console.log(valueInNumber);
// console.log(typeof(valueInNumber));

let score1 = "33abc"
// console.log("score1 type: "+ typeof(score1))

let valueInNumber1 = Number(score1)
// console.log("Type Of valueInNumber1:  " + valueInNumber1);

let value = 44
let negValue = -value
// console.log(negValue)

// console.table(
//     [
//         2+2,
//         2*2,
//         2**3,
//         2%3
//     ]
// )
let str1 = "ashraful"
let str2 = " alam"
let str3 = str1 + str2
// console.log(str3)

// console.log("1" + 2)
// console.log(1 + "2")
// console.log( "1" + 2 + 3)
// console.log( 1 + 2 + "3")
// Note: This kind of code is not preferable. But for exam or interview question this might be okay to understand.

// console.log(true)
// console.log(+true)// Note: This kind of code is not preferable. But for exam or interview question this might be okay to understand.

let x = 33
let x1 = ++x
let y = 44
let y1 = y++

// console.log(x1 , x)
// console.log(y1, y)

// If used postfix, with operator after operand (for example, x++),
//  the increment operator increments and returns the value before incrementing. 
// If used as a prefix, with operator after operand (for example, ++x),
//  the increment operator increments and returns the value after incrementing. 

// console.log("2" > 1)
// console.log("02" > 1)

// console.log(null > 0)
// console.log(null == 0)
// console.log(null >= 0)

// Note: The reason is that an equality check (==) and comparison check(< >=) works differently.
// Comparison converts null to a number , treating as 0. That's why example 3 (null>=0) is true and
//  example 1 (null>0) is false.

// console.log(undefined == 0)
// console.log(undefined < 0)
// console.log(undefined > 0)

console.log("2" === 2)

// Note: (===) is not only checks the value but also checks the data type same or not. It's strictly check .

// Note: Very important for interview question