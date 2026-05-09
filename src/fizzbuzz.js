export function fizzbuzz(){
  //tu código va aqui
  /* 
   
 for (let i = 1; i <= 100; i++) {
   if (i % 3 === 0) {
    console.log("Fizz");  //? multiplo de 3
  } else if (i % 5 === 0) {
    console.log("Buzz");  //? multiplo de 5
  } else if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");  //? multiplo de 3 y 5
  } else {
    console.log(i);
  }
  
 }
 */
for (let i = 1; i <= 100; i++) {
   if (i % 3 === 0 && i % 5 === 0) {
     console.log("FizzBuzz");  //? multiplo de 3 y 5
    } else if (i % 5 === 0) {
      console.log("Buzz");  //? multiplo de 5
    } else if (i % 3 === 0) {
    console.log("Fizz");  //? multiplo de 3
  } else {
    console.log(i);
  }
  
 }
 console.log("by Emmanuel Garibay")
}

fizzbuzz();