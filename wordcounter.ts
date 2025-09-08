// Tarea 6
// CARREOLA JIMENEZ ALEJANDRO 
// 319197154
// TEMAS ESPECIALES DE PROGRAMACION 2
// Grupo: 1007 (2026-I)
// Bugfix de la función que se vió en clase.

class WordCounter {
  text: string;

  constructor(text: string) {
    this.text = text;
  }

  getText(): string {
    return this.text;
  }

  counter(): Map<string, number> {
    let word = "";
    const map = new Map<string, number>();

    for (let i = 0; i < this.text.length; i++) {
      const char = this.text[i];

      if (char === " ") {
        if (word !== "") {  
          if (map.has(word)) {
            const val = map.get(word)!;
            map.set(word, val + 1);
          } else {
            map.set(word, 1);
          }
        }
        word = "";
      } else {
        word += char;
      }
    }

    if (word !== "") {
      if (map.has(word)) {
        const val = map.get(word)!;
        map.set(word, val + 1);
      } else {
        map.set(word, 1);
      }
    }

    return map;
  }
}

const text = "Una vida sin pan o una vida feliz";
const wordCounter = new WordCounter(text);
console.log(wordCounter.getText());

const result = wordCounter.counter();

result.forEach((value, key) => {
  console.log(key, "-", value);
});
