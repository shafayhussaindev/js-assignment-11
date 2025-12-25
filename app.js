// answer 1
function ans1() {
    let input1 = prompt("Enter first Name:");
    let input2 = prompt("Enter last Name:");

    document.write("Hello " + input1 + " " + input2 + ".");
}

// answer 2
function ans2() {
    let phoneName = prompt("Enter the model you want:");
    document.write("My favorite phone is: " + phoneName + "<br>");
    document.write("Length of string: " + phoneName.length);
}

// answer 3
function ans3() {
    let str = "Pakistani";
    document.write("String: " + str + "<br>");
    document.write("Index of 'n': " + str.indexOf('n'));
}

// answer 4
function ans4() {
    let str = "Hello World";
    document.write("String: " + str + "<br>");
    document.write("Last index of 'l': " + str.lastIndexOf('l'));
}

// answer 5
function ans5() {
    let str = "Pakistani";
    document.write("String: " + str + "<br>");
    document.write("Character at index 3: " + str.charAt(3));
}

// answer 6
function ans6() {
    let input1 = prompt("Enter first Name:");
    let input2 = prompt("Enter last Name:");
    let fullName = input1.concat(" ", input2);
    document.write("Hello " + fullName + ".");
}

// answer 7
function ans7() {
    let city = "Hyderabad";
    document.write("City: " + city + "<br>");
    let newCity = city.replace("Hyder", "Islam");
    document.write("After replacement: " + newCity);
}

// answer 8
function ans8() {
    let message = "Ali and Sami are best friends. They play cricket and football together.";
    document.write("Original message: " + message + "<br>");
    let newMessage = message.replace(/and/g, "&");
    document.write("After replacement: " + newMessage);
}

// answer 9
function ans9() {
    let str = "472";
    document.write("Value: " + str + "<br>");
    document.write("Type: " + typeof str + "<br>");
    let num = Number(str);
    document.write("Value: " + num + "<br>");
    document.write("Type: " + typeof num);
}

// answer 10
function ans10() {
    let userInput = prompt("Enter some text:");
    document.write("User input: " + userInput + "<br>");
    document.write("Uppercase: " + userInput.toUpperCase());
}

// answer 11
function ans11() {
    let userInput = prompt("Enter some text:");
    document.write("User input: " + userInput + "<br>");
    document.write("Title case: " + userInput.replace(/\b\w/g, function (char) {
        return char.toUpperCase();
    }));
}

// answer 12
function ans12() {
    let num = 35.36;
    document.write("Original number: " + num + "<br>");
    document.write("Number without decimal point: " + num.toFixed(0));
}