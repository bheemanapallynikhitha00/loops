
{
    // FizzBuzz (1 to 50)

    for (let i = 1; i <= 50; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
}

{
    // GCD

    let num1 = 24;
    let num2 = 36;
    let gcd = 1;

    for (let i = 1; i <= num1 && i <= num2; i++) {
        if (num1 % i === 0 && num2 % i === 0) {
            gcd = i;
        }
    }

    console.log("THE GCD of " + num1 + " and " + num2 + " is " + gcd);
}

{
    // Sum of multiples of 3 or 5 below 50

    let sum = 0;

    for (let i = 1; i < 50; i++) {
        if (i % 3 === 0 || i % 5 === 0) {
            sum = sum + i;
        }
    }

    console.log("The sum of all multiples of 3 or 5 below 50 is " + sum);
}

{
    // Decreasing Star Pattern

    for (let i = 5; i >= 1; i--) {
        let star = "";

        for (let j = 1; j <= i; j++) {
            star = star + "* ";
        }

        console.log(star);
    }
}

{
    // Increasing Number Pattern

    let num = 1;

    for (let i = 1; i <= 5; i++) {
        let star = "";

        for (let j = 1; j <= i; j++) {
            star = star + num + " ";
            num++;
        }

        console.log(star);
    }
}

{
    // Decreasing Number Pattern

    let number = 1;

    for (let i = 5; i >= 1; i--) {
        let star = "";

        for (let j = 1; j <= i; j++) {
            star = star + number + " ";
            number++;
        }

        console.log(star);
    }
}

{
    // Number and Star Pattern

    for (let i = 1; i <= 5; i++) {
        let star = "";

        for (let j = 1; j <= 5 - i; j++) {
            star = star + "1";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            star = star + "*";
        }

        for (let j = 1; j <= 5 - i; j++) {
            star = star + "1";
        }

        console.log(star);
    }
}

{
    // Pyramid Star Pattern

    for (let i = 1; i <= 5; i++) {
        let star = "";

        for (let j = 1; j <= 5 - i; j++) {
            star = star + " ";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            star = star + "*";
        }

        console.log(star);
    }
}

{
    // FooFizzBuzzBar (1 to 1000)

    for (let i = 1; i <= 1000; i++) {
        let result = "";

        if (i % 2 === 0) {
            result += "Foo";
        }

        if (i % 3 === 0) {
            result += "Fizz";
        }

        if (i % 5 === 0) {
            result += "Buzz";
        }

        if (i % 7 === 0) {
            result += "Bar";
        }

        if (result === "") {
            console.log(i);
        }
        else {
            console.log(result);
        }
    }
}

{
    // Hello World 10 times

    for (let i = 1; i <= 10; i++) {
        console.log("HELLO WORLD");
    }
}

{
    // Print multiples of 10

    for (let i = 1; i <= 5; i++) {
        console.log(i * 10);
    }
}

{
    // Let Scope

    for (let i = 0; i < 5; i++) {
        const name = "Sindhura";
        console.log(i);
    }
}

{
    // Var Scope

    for (var i = 0; i < 5; i++) {
        console.log(i);
    }

    console.log(i);
}

{
    // Multiplication Table of 5

    for (let i = 1; i <= 5; i++) {
        console.log("5 x " + i + " = " + (5 * i));
    }
}

{
    // Single Line Star Pattern

    let star = "";

    for (let i = 1; i <= 5; i++) {
        star = star + "*";
    }

    console.log(star);
}

{
    // Increasing Star Pattern

    for (let i = 1; i <= 4; i++) {
        let star = "";

        for (let j = 1; j <= i; j++) {
            star = star + "*";
        }

        console.log(star);
    }
}

{
    // Square Star Pattern

    for (let i = 1; i <= 4; i++) {
        let star = "";

        for (let j = 1; j <= 4; j++) {
            star = star + "*";
        }

        console.log(star);
    }
}

{
    // Increasing Number Pattern

    for (let i = 1; i <= 8; i++) {
        let num = "";

        for (let j = 1; j <= i; j++) {
            num = num + j;
        }

        console.log(num);
    }
}

{
    // Decreasing Number Pattern

    for (let i = 9; i >= 1; i--) {
        let num = "";

        for (let j = 9; j >= 10 - i; j--) {
            num = num + j;
        }

        console.log(num);
    }
}

{
    // Reverse Triangle Number Pattern

    for (let i = 5; i >= 1; i--) {
        let num = "";

        for (let j = 1; j <= i; j++) {
            num = num + j;
        }

        console.log(num);
    }
}

{
    // 1 and 8 Pattern

    for (let i = 1; i <= 5; i++) {
        let num = "";

        for (let j = 1; j <= 5; j++) {
            if (j <= 5 - i) {
                num = num + "1";
            }
            else {
                num = num + "8";
            }
        }

        console.log(num);
    }
}

{
    // Number Pattern Calculation 1

    let num = 0;

    for (let i = 0; i <= 8; i++) {
        console.log(num + " * 9 + " + (8 - i) + " = " + (num * 9 + 8 - i));

        num = num * 10 + (9 - i);
    }
}

{
    // Number Pattern Calculation 2

    let num = 0;

    for (let i = 1; i <= 9; i++) {
        num = num * 10 + i;

        console.log(num + " x 8 + " + i + " = " + (num * 8 + i));
    }
}

{
    // Number Pattern

    for (let i = 1; i <= 6; i++) {
        console.log(i + " " + (10 - i) + " " + (i * 2 - 2));
    }
}

{
    // Sum of 1 to 100

    let sum = 0;

    for (let i = 1; i <= 100; i++) {
        sum = sum + i;
    }

    console.log(sum);
}

{
    // Factorial

    let num = 5;
    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact = fact * i;
    }

    console.log(fact);
}

{
    // Count Digits

    let num = 90817;
    let count = 0;

    while (num > 0) {
        num = Math.floor(num / 10);
        count++;
    }

    console.log(count);
}

{
    // Reverse a Number

    let num = 1234;
    let reverse = 0;

    while (num > 0) {
        let digit = num % 10;
        reverse = reverse * 10 + digit;
        num = Math.floor(num / 10);
    }

    console.log(reverse);
}

{
    // Prime Number

    let num = 29;
    let count = 0;

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            count++;
        }
    }

    if (count === 2) {
        console.log("Prime");
    }
    else {
        console.log("Not prime");
    }
}
