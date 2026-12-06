//1)
let numFirst = 3;
let numSecond = 5;
document.write(`Sum of ${numFirst} and ${numSecond} is ${numFirst + numSecond} <br><br> <br> `);

//2)
document.write(`Subtraction of ${numFirst} and ${numSecond} is ${numFirst - numSecond} <br>`);
document.write(`multiplication of ${numFirst} and ${numSecond} is ${numFirst * numSecond} <br>`);
document.write(`division of ${numFirst} and ${numSecond} is ${numFirst / numSecond} <br>`);
document.write(`modulus of ${numFirst} and ${numSecond} is ${numFirst % numSecond} <br> <br><br>`);

//3)
let number;
document.write(`Value after variable declaration is ${number} <br>`);
number = 5;
document.write(`Initial value:${number} <br>`);
++number;
document.write(`Value after increment is:${number} <br>`);
number += 7;
document.write(`Value after addition is:${number} <br>`);
--number;
document.write(`Value after decrement is:${number} <br>`);
number %= 3;
document.write(`The remainder is:${number} <br> <br><br>`);

//4)
let ticketPrice = 600;
let ticketBuy = 5;
document.write(`Total cost to buy ${ticketBuy} tickets to a movie is ${ticketPrice * ticketBuy}PKR <br><br> <br>`);

//5)
let table = 4;
document.write("Table of 4 <br>");
document.write(`4x1=${4 * 1} <br>`);
document.write(`4x2=${4 * 2} <br>`);
document.write(`4x3=${4 * 3} <br>`);
document.write(`4x4=${4 * 4} <br>`);
document.write(`4x5=${4 * 5} <br>`);
document.write(`4x6=${4 * 6} <br>`);
document.write(`4x7=${4 * 7} <br>`);
document.write(`4x8=${4 * 8} <br>`);
document.write(`4x9=${4 * 9} <br>`);
document.write(`4x10=${4 * 10} <br> <br><br>`);

//6)
let celcius = 25;
let fahrenheit = 70;
let c = (fahrenheit - 32) * 5/9;
let f = (celcius * 9/5 ) + 32;
document.write(`${celcius} Celcius is ${f} Fahrenheit <br> `);
document.write(`${fahrenheit} Fahrenheit is ${c} Celcius <br><br> <br> `);

//7)
let itemOnePrice = 650;
let itemOneQuantity = 3;
let itemTwoPrice = 100;
let itemTwoQuantity = 7;
let shippingCharges = 100;

document.write("<b> Shopping Cart </b> <br> <br> ");
document.write(`Price of item 1 is ${itemOnePrice} <br>`);
document.write(`Quantity of item 1 is ${itemOneQuantity} <br>`);
document.write(`Price of item 2 is ${itemTwoPrice} <br>`);
document.write(`Quantity of item 2 is ${itemTwoQuantity} <br>`);
document.write(`Shipping Charges ${shippingCharges} <br> <br>`);
document.write(`Total cost of your order is ${itemOnePrice * itemOneQuantity + itemTwoPrice * itemTwoQuantity + shippingCharges} <br> <br> <br>`);

//8)
let totalMarks = 980;
let obtainedMarks = 804;
document.write("<b> Marks Sheet </b> <br> <br> ");
document.write(`Total marks:${totalMarks} <br>`);
document.write(`Marks obtained:${obtainedMarks} <br>`);
document.write(`Percentage:${obtainedMarks * 100 / totalMarks}% <br> <br> <br>`);
 
//9)
let usDollar = 10;
let saudiRiyal = 25;
document.write("<b> Currency in PKR </b> <br> <br> ");
document.write(`Total Currency in PKR:${usDollar * 104.80 + 25 * 28} <br> <br> <br>`);

//10)
let firstProgram = 5;
let secondProgram = ((firstProgram + 5) * 10 ) / 2;
document.write(`Program Result is:${secondProgram} <br> <br> <br>`);

//11)
let currentYear = 2016;
let birthYear = 1992;
document.write("<b> Age Calculator </b> <br> <br> ");
document.write(`Current Year:${currentYear} <br>`);
document.write(`Birth Year:${birthYear} <br>`);
document.write(`Your Age is :${currentYear - birthYear} <br> <br> <br>`);

//12)
let radius = 20;
let circumFerence = 2 * 3.142 * radius;
let area = 3.142 * radius * radius;
document.write("<b> The Geometrizer </b> <br> <br> ");
document.write(`Radius of a circle:${radius} <br>`);
document.write(`The circumference is:${circumFerence} <br>`);
document.write(`The area is:${area} <br> <br> <br>`);

//13)
let favouriteSnack = "chocolate chip";
let currentAge = 15;
let maximumAge = 65;
let amountPerDay = 3;
let eatTotal = (maximumAge - currentAge) * 365 * amountPerDay;
document.write("<b> The Lifetime Supply Calculator </b> <br> <br> ");
document.write(`Favourite Snack:${favouriteSnack} <br>`);
document.write(`Current age:${currentAge} <br>`);
document.write(`Estimated Maximum Age:${maximumAge} <br>`);
document.write(`Amount of Snacks per day:${amountPerDay} <br>`);
document.write(`You will need ${eatTotal} ${favouriteSnack} to last you until the ripe old age of ${maximumAge} <br>`);
