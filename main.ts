input.onButtonPressed(Button.A, function () {
    basic.showString("Gijs Otten")
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(1)
    basic.showIcon(IconNames.Happy)
})
basic.forever(function () {
	
})
