// Bible verses for the slider
const verses = [
  "Philippians 4:13 - I can do all things through Christ who strengthens me.",
  "Jeremiah 29:11 - For I know the plans I have for you, declares the Lord.",
  "John 3:16 - For God so loved the world that He gave His only Son.",
  "Psalm 23:1 - The Lord is my shepherd; I shall not want.",
  "Isaiah 41:10 - Do not fear, for I am with you."
];

let index = 0;
const verseElement = document.getElementById("verse");

function showVerse() {
  verseElement.style.opacity = 0; // fade out
  setTimeout(() => {
    verseElement.textContent = verses[index];
    verseElement.style.opacity = 1; // fade in
    index = (index + 1) % verses.length;
  }, 500);
}

// Start verse slider
showVerse();
setInterval(showVerse, 4000);
