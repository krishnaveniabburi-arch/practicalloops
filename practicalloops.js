// part 1 Fizz buzz
// check if number is divisible by 3. log FIZZ
for (let i = 0; i <= 100; i++){
   if(i % 3 === 0)
    console.log("FIZZ")
else {
    console.log(i);
}    
}

//check if number is divisible by 5 log buzz
for (let i = 0; i <= 100; i++)
 if(i % 5 === 0)
     console.log("BUZZ")
    else {console.log(i);

    }

// if a number is divisible by 3 and 5 log FIZZ BUZZ
for (let i = 0; i <= 100; i++)
if (i % 3 === 0 && i % 5 === 0 )
    console.log("FIZZ BUZZ");
else {
    console.log("i");
}

// prime time-part 2
// Declare an arbitrary number,n
let n = 4;
//Create a loop that searches for the next prime number
while(true) {
    n++; // checking the next number is incrementing
    let isprime = true;
    // check if the number is prime
    if (n < 2)
         isprime = false;
        for (let i = 2; i <= Math.sqrt(n); i++){
            if (n % i === 0){
                isprime = false;
                break; // not a prime exit here and check inner loop
            }
        }
        // if prime is found log it and exit the loop
        if (isprime) {
            console.log(n);
            break;
        }
}




