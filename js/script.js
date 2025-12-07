const Buttons = document.querySelectorAll(".numbers-container button");
const Result = document.querySelector(".result");
var number = [];
var settedNumber = "";
var lastAction;

Buttons.forEach(function (button) {
    button.addEventListener("click", function(e) {
        if (button.className == "number") {
            number.push(button.id);
        }
        if (button.className == "operation") {
            if (button.id == "del") {
                number.pop();
            } else if (button.id == "equal") {
                if (settedNumber != "") {
                    calcController(lastAction, settedNumber);
                    console.log(settedNumber);
                    settedNumber = "";
                    number = String(number[0]).split("");
                }
            } else if (button.id == "clean") {
                number = [];
                settedNumber = "";
            } else if (button.id == "minus") {
                if (number[0] != null && number[0] != "-") {number.unshift("-")};
            } else if (button.id == ".") {
                if (number[0] != null && !number.includes(".")) {number.push(".")};
            } else {
                lastAction = button.id;
                if (settedNumber == "") {
                    settedNumber = number.join('');
                    number = [];
                } else {
                    calcController(button.id, settedNumber);
                    console.log(settedNumber);
                    settedNumber = "";
                    number = String(number[0]).split("");
                }
            }
        }
        resultChanger();
    });
});

function calcController (action, value) {
    switch (action) {
        case "sum":
            number = [Number(value) + Number(number.join(""))];
            break;
        case "sub":
            number = [Number(value) - Number(number.join(""))];
            break;
        case "plus":
            number = [Number(value) * Number(number.join(""))];
            break;
        case "frac":
            number = [Number(value) / Number(number.join(""))];
            break;
        default:
            break;
    };
};

function resultChanger () {
    if (number[0] == null) {
        Result.textContent = 0;
        return;
    }
    Result.textContent = number.join('');
}