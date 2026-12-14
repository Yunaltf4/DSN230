# Module 1

Compteur binaire
- Dans ce mini projet j'ai fait un compteur binaire avec makeCode. La manière que j'ai fait ce compteur je l'ai fait en 3 partie + ou -. Il peut compter jusqu'à 1024
-- Les boutons A et B ajoute ou réduit le nombre qui est sauvegardé dans la mémoire qui est "num"
-- Quand je secoue le adafruit, il remet le "num" à 1 et joue un son
-- la fonction la plus important est "show"
  - -- Si le nombre temporaire (qui est égale à num) est plus grand que 512 (moitier de 1024) il fait moins 512 et la même chose en divisant par 2 le nombre maximum a chaque fois. (512, 256, 128, 64, 32, 16, 8, 4, 2, 1). À chaque fois qu'il peut faire un moins il affiche une lumière qui lui est assigné.