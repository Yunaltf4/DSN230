input.buttonA.onEvent(ButtonEvent.Click, function () {
    if (gameStarted == 0) {
        gameStarted = 1
        timerGen = Math.randomRange(3, 10)
        showNum()
        light.setAll(0xff0000)
        music.playTone(392, music.beat(BeatFraction.Half))
        pause(1000)
        light.setAll(0xffff00)
        music.playTone(440, music.beat(BeatFraction.Half))
        pause(1000)
        light.setAll(0x00ff00)
        music.playTone(587, music.beat(BeatFraction.Half))
        gameStarted = 2
        light.clear()
        Clock()
    }
})
function Clock() {
    while (timerGen > 0) {
        pause(1000)
        timerGen = timerGen - 1
    }
    gameStarted = 0
    light.showAnimation(light.rainbowAnimation, 1000)
    light.clear()
    winner()
}
function showNum() {
    while (timeGenTemp < timerGen) {
        light.setPixelColor(timeGenTemp, 0xff00ff)
        timeGenTemp = timeGenTemp + 1
    }
    pause(2000)
    light.clear()
}
function winner() {
    if (timerPlayer == 0) {
        light.setAll(0xff0000)
        music.powerDown.play()
        pause(2000)
        reset()
    } else if (p1 == timerPlayer) {
        light.setAll(0xffffff)
        music.powerUp.play()
        pause(2000)
        reset()
    } else if (p2 == timerPlayer) {
        light.setAll(0xff0000)
        music.powerUp.play()
        pause(2000)
        reset()
    } else if (p3 == timerPlayer) {
        light.setAll(0xffff00)
        music.powerUp.play()
        pause(2000)
        reset()
    } else if (p4 == timerPlayer) {
        light.setAll(0x00ff00)
        music.powerUp.play()
        pause(2000)
        reset()
    }
}
function reset() {
    gameStarted = 0
    timerPlayer = 0
    timerGen = 0
    timeGenTemp = 0
    p1 = 0
    p1Played = 0
    p2 = 0
    p2Played = 0
    p3 = 0
    p3Played = 0
    p4 = 0
    p4Played = 0
    light.clear()
}
input.touchA1.onEvent(ButtonEvent.Click, function () {
    if (gameStarted == 2 && p1Played == 0) {
        light.setPixelColor(6, 0xffffff)
        timerPlayer += 1
        p1 = timerPlayer
        p1Played = 1
    }
    if (gameStarted == 0) {
        light.setAll(0xffffff)
        pause(500)
        light.clear()
    }
})
input.touchA2.onEvent(ButtonEvent.Click, function () {
    if (gameStarted == 2 && p2Played == 0) {
        light.setPixelColor(8, 0xff0000)
        timerPlayer += 1
        p2 = timerPlayer
        p1Played = 1
    }
    if (gameStarted == 0) {
        light.setAll(0xff0000)
        pause(500)
        light.clear()
    }
})
input.touchA5.onEvent(ButtonEvent.Click, function () {
    if (gameStarted == 2 && p3Played == 0) {
        light.setPixelColor(1, 0xffff00)
        timerPlayer += 1
        p3 = timerPlayer
        p3Played = 1
    }
    if (gameStarted == 0) {
        light.setAll(0xffff00)
        pause(500)
        light.clear()
    }
})
input.touchA6.onEvent(ButtonEvent.Click, function () {
    if (gameStarted == 2 && p4Played == 0) {
        light.setPixelColor(3, 0x00ff00)
        timerPlayer += 1
        p4 = timerPlayer
        p4Played = 1
    }
    if (gameStarted == 0) {
        light.setAll(0x00ff00)
        pause(500)
        light.clear()
    }
})
let p4Played = 0
let p4 = 0
let p3Played = 0
let p3 = 0
let p2Played = 0
let p2 = 0
let p1Played = 0
let p1 = 0
let timeGenTemp = 0
let timerGen = 0
let timerPlayer = 0
let gameStarted = 0
gameStarted = 0
timerPlayer = 0
timerGen = 0
timeGenTemp = 0
p1 = 0
p1Played = 0
p2 = 0
p2Played = 0
p3 = 0
p3Played = 0
p4 = 0
p4Played = 0
