#include <Adafruit_CircuitPlayground.h>

int num = 0;

void setup() {
  CircuitPlayground.begin();
  show();
}

void loop() {
  if (CircuitPlayground.rightButton() && num < 1023) {
    num++;
    show();
    delay(200);
  }

  if (CircuitPlayground.leftButton() && num > 0) {
    num--;
    show();
    delay(200);
  }
}

void show() {
  for (int i = 0; i < 10; i++) {
    checker(1 << i, i);
  }
}

void checker(int div, int led) {
  if (num & div){
    CircuitPlayground.setPixelColor(led, 255, 0, 0);
  }
  else{
    CircuitPlayground.setPixelColor(led, 0, 0, 0);
  }
}