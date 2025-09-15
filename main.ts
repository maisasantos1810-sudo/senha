input.onButtonPressed(Button.A, function () {
    a = a + 0
    teste = 5
    basic.showNumber(teste)
    basic.pause(100)
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    controle = "" + _1 + _2 + _3 + _4
    if (parseFloat(controle) == senha) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})
input.onButtonPressed(Button.B, function () {
    a = a + 0
    teste = 2
    basic.showNumber(0)
    basic.pause(100)
    basic.clearScreen()
})
let controle = ""
let senha = 0
let teste = 0
let a = 0
let _4 = 0
let _3 = 0
let _2 = 0
let _1 = 0
basic.clearScreen()
a = 0
teste = 0
_1 = 0
_2 = 0
_3 = 0
_4 = 0
senha = 5
basic.forever(function () {
    if (a == 1) {
        _1 = teste
    }
    if (a == 2) {
        _2 = teste
    }
    if (a == 3) {
        _3 = teste
    }
    if (a == 4) {
        _4 = teste
    }
})
