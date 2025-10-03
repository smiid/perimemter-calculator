var choice = prompt("Please Enter Your Choice: \n 1.Perimeter of Rectangle \n 2.Perimeter of Circle \n 3.Perimeter of Triangle \n 4.Perimeter of Paralellogram")

if (choice== '1') {
    var l = prompt("Enter length: ");
    var b = prompt("Enter breadth: ");
    var result = 2*(Number(l) + Number(b));
    alert("The perimeter is: " + result)
}

if (choice== '2') {
    var r = prompt("Enter radius: ");
    var result = 2 * 3.142 * Number(r);
    alert("The perimeter is: " + result)
}

if (choice== '3') {
    var h = prompt("Enter height: ");
    var b = prompt("Enter base: ");
    var result = 0.5 * Number(h) * Number(b);
    alert("The perimeter is: " + result)
}

if (choice== '4') {
    var b = prompt("Enter base: ");
    var s = prompt("Enter side: ");
    var result = 2*(Number(b) + Number(s));
    alert("The perimeter is: " + result)
}