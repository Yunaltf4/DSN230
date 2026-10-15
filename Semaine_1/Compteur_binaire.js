function Sound() {
    if (!(num == 0)) {
        if (num % 10 == 0) {
            music.pewPew.play()
        }
    }
}
function Show() {
    temp = num
    if (temp >= 512) {
        light.setPixelColor(9, 0xff0000)
        temp = temp - 512
    } else {
        light.setPixelColor(9, light.rgb(0, 0, 0))
    }
    if (temp >= 256) {
        light.setPixelColor(8, 0xff0000)
        temp = temp - 256
    } else {
        light.setPixelColor(8, light.rgb(0, 0, 0))
    }
    if (temp >= 128) {
        light.setPixelColor(7, 0xff0000)
        temp = temp - 128
    } else {
        light.setPixelColor(7, light.rgb(0, 0, 0))
    }
    if (temp >= 64) {
        light.setPixelColor(6, 0xff0000)
        temp = temp - 64
    } else {
        light.setPixelColor(6, light.rgb(0, 0, 0))
    }
    if (temp >= 32) {
        light.setPixelColor(5, 0xff0000)
        temp = temp - 32
    } else {
        light.setPixelColor(5, light.rgb(0, 0, 0))
    }
    if (temp >= 16) {
        light.setPixelColor(4, 0xff0000)
        temp = temp - 16
    } else {
        light.setPixelColor(4, light.rgb(0, 0, 0))
    }
    if (temp >= 8) {
        light.setPixelColor(3, 0xff0000)
        temp = temp - 8
    } else {
        light.setPixelColor(3, light.rgb(0, 0, 0))
    }
    if (temp >= 4) {
        light.setPixelColor(2, 0xff0000)
        temp = temp - 4
    } else {
        light.setPixelColor(2, light.rgb(0, 0, 0))
    }
    if (temp >= 2) {
        light.setPixelColor(1, 0xff0000)
        temp = temp - 2
    } else {
        light.setPixelColor(1, light.rgb(0, 0, 0))
    }
    if (temp >= 1) {
        light.setPixelColor(0, 0xff0000)
        temp = temp - 1
    } else {
        light.setPixelColor(0, light.rgb(0, 0, 0))
    }
}
input.buttonA.onEvent(ButtonEvent.Click, function () {
    if (num < 1024) {
        num = num + 1
    } else {
        num = 1
    }
})
input.buttonB.onEvent(ButtonEvent.Click, function () {
    if (num > 0) {
        num = num - 1
    } else {
        num = 0
    }
})
input.onGesture(Gesture.Shake, function () {
    num = 1
    music.powerDown.play()
    light.clear()
})
let temp = 0
let num = 0
num = 1
forever(function () {
    if (input.buttonA.isPressed() || input.buttonB.isPressed()) {
        Sound()
        Show()
    }
})
