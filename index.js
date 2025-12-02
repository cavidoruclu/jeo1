// ===== Default Teams =====
const teams = [
  { name: "Team 1", score: 0, scoreHistory: [] },
  { name: "Team 2", score: 0, scoreHistory: [] },
  { name: "Team 3", score: 0, scoreHistory: [] },
  { name: "Team 4", score: 0, scoreHistory: [] }
];

let currentQuestionValue = 0;

// ===== Categories & Questions =====
const data = {
  // 6 Categories (Removed Math & Tech)
  categories: [
    "History", "Science", "Movies", 
    "Geography", "Sports", "Random"
  ],
  questions: {
    // 6 Items per row
    100:  ["What 19th-century invention allowed the first instant transmission of messages across long distances?", "What type of energy is stored in a stretched rubber band?", "What animated film features the song Let It Go?", "The name of the desert covering most of North Africa.", "How many balls are used to start a game of billiards (pool), excluding the cue ball?", "In Norse mythology, this god of thunder wields the hammer Mjölnir."],
    200:  ["This French military and political leader crowned himself Emperor of France in 1804.", "What unit is used to measure electrical resistance?", "The character of Neo is the protagonist of which science fiction film trilogy?", "The imaginary line that circles the Earth halfway between the North Pole and the South Pole.", "Which three countries will host the 2026 world cup?", "This is the most common letter in the English alphabet."],
    300:  ["This series of trade routes connected the East and West, primarily for silk and spices.", "The name for a group of stars, dust, and gas held together by gravity.", "Which actor played Captain Jack Sparrow in the Pirates of the Caribbean film series?", "What country is both the smallest country in the world and an enclave within the city of Rome?", "What is the minimum number of games played in a best-of-seven series, such as the NBA Finals?", "This term refers to the smallest addressable element in a raster image display, which combines to form a picture."],
    400:  ["This ancient Greek philosopher was the teacher of Alexander the Great.", "The phenomenon where light bends as it passes from one medium to another is called", "What is the name of the golden statue given out at the annual Academy Awards ceremony?", "What is the name of the river that flows through London, England?", "The professional wrestling event known as WrestleMania is the flagship event for which organization?", "This Roman general and dictator was famously assassinated on the Ides of March in 44 BCE."],
    500:  ["The 1969 Apollo 11 mission first landed on the moon, launching from this U.S. state.", "This organelle is commonly referred to as the powerhouse of the cell.", "The fictional material used by Tony Stark to power his Iron Man suits.", "What is the largest landlocked country in the world by area?", "The professional soccer league of Spain is commonly known by what two-word Spanish name?", "The process by which plants convert light energy into chemical energy, creating glucose and releasing oxygen."],
    600:  ["What European nation colonized Brazil?", "What is the smallest type of blood vessel in the body?", "In The Lord of the Rings trilogy, what is the name of the volcano where the One Ring must be destroyed?", "What is the only country in South America whose official language is Portuguese?", "Tell one of two constructors that have won the most F1 World Constructors' Championships.", "This is the common name of the Japanese martial art that translates as the way of the foot and fist."],
    700:  ["The name of the ancient wonder located in Alexandria, Egypt, that was one of the tallest structures in the ancient world.", "What is the name for a substance that speeds up a chemical reaction without being consumed?", "What was the last horcrux in Harry Potter series?", "What mountain chain separates the continents of Europe and Asia?", "What is the highest possible score a single player can achieve in a standard frame of bowling?", "This Nobel Prize-winning scientist is famous for her pioneering research on radioactivity and was the first person to win Nobel Prizes in two different scientific fields."],
    800:  ["The treaty that officially ended World War I.", "What is the term for an organism that can create its own food, usually through photosynthesis?", "The director who is known for his highly dense, complex, and nonlinear narratives in films like Memento, Inception, and Tenet.", "The term used by geographers to describe the slow, massive movement of Earth's crustal plates.", "In baseball, what is it called when a player hits a home run with the bases fully loaded (three runners on base)?", "This popular video game franchise, first released in 1985, features an Italian plumber saving a princess from the villain Bowser."],
    900:  ["This explorer, sailing for Spain, was the first European to lead an expedition to circumnavigate the Earth, though he died along the way.", "What part of the eye is responsible for focusing light onto the retina?", "Which movie does the iconic line 'with great power comes great responsibility' belong to?", "The term for a person who studies and draws maps.", "This is the name of the rule in football that was introduced in 1992 allowing goalkeepers to handle the ball only if it was not intentionally passed to them by a teammate's foot.", "In Greek mythology, this creature was a monster with the head of a bull and the body of a man, trapped in a labyrinth."],
    1000: ["What was the name of the government established in Germany after WWI, which failed and led to the rise of the Nazis?", "This is the name of the process by which a cell divides into two identical daughter cells.", "In the movie Goal II: Living the Dream, Santiago Muñez's team, Real Madrid, plays against which English club in the UEFA Champions League final?", "This line of longitude, passing through Greenwich, England, is designated as 0 degrees.", "In 2010, this German driver became the youngest-ever F1 World Champion at the age of 23.", "What was the name of the first Pirates of the Caribbean movie?"]
  },
  answers: {
    // 6 Items per row
    100:  ["The telegraph", "Potential Energy", "Frozen", "The Sahara Desert", "15", "Thor"],
    200:  ["Napoleon Bonaparte", "The Ohm", "The Matrix", "The Equator", "Canada, Mexico and the United States", "E"],
    300:  ["The Silk Road", "A Galaxy", "Johnny Depp", "Vatican City", "Four", "Pixel"],
    400:  ["Aristotle", "Refraction", "Oscar", "The River Thames", "WWE (World Wrestling Entertainment)", "Julius Caesar"],
    500:  ["Florida", "The Mitochondrion (or Mitochondria)", "Arc Reactor (or Vibranium)", "Kazakhstan", "La Liga", "Photosynthesis"],
    600:  ["Portugal", "Capillary", "Mount Doom", "Brazil", "Ferrari or Williams", "Karate"],
    700:  ["The Lighthouse of Alexandria", "A Catalyst", "Nagini", "The Ural Mountains", "30 (a perfect game)", "Marie Curie"],
    800:  ["The Treaty of Versailles", "An Autotroph", "Christopher Nolan", "Plate Tectonics", "A Grand Slam", "Super Mario Bros."],
    900:  ["Ferdinand Magellan", "The Lens", "Spider-man", "Cartographer", "Back-Pass Rule", "Minotaur"],
    1000: ["The Weimar Republic", "Mitosis", "Arsenal", "The Prime Meridian", "Sebastian Vettel", "Pirates of the Caribbean: The Curse of the Black Pearl"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const board = document.getElementById("board");
  
  // *** THIS IS THE FIX ***
  // We force the grid to use 6 columns instead of the default 8
  board.style.gridTemplateColumns = "repeat(6, 1fr)"; 

  const modal = document.getElementById("modal");
  const questionText = document.getElementById("questionText");
  const showAnswerBtn = document.getElementById("showAnswerBtn");
  const closeBtn = document.getElementById("closeBtn");

  // ===== Scoreboard =====
  const scoreboard = document.createElement("div");
  scoreboard.id = "scoreboard";
  document.body.insertBefore(scoreboard, document.querySelector(".board-container"));

  teams.forEach((team,i) => {
    const div = document.createElement("div");
    div.className = "team-box";
    div.innerHTML = `
      <h3>${team.name}</h3>
      <p id="score-${i}">${team.score}</p>
      <button class="add-btn" data-index="${i}">+Points</button>
      <button class="subtract-btn" data-index="${i}">Undo Last</button>
    `;
    scoreboard.appendChild(div);
  });

  // ===== Build Board Headers =====
  data.categories.forEach(cat => {
    const header = document.createElement("div");
    header.className = "header";
    header.textContent = cat;
    board.appendChild(header);
  });

  // ===== Build Question Boxes =====
  const pointsValues = [100,200,300,400,500,600,700,800,900,1000];
  pointsValues.forEach(points => {
    for(let c=0; c<data.categories.length; c++){
      const box = document.createElement("div");
      box.className = "box";
      box.textContent = points;
      box.addEventListener("click", () => {
        currentQuestionValue = points;
        questionText.textContent = data.questions[points][c];
        questionText.dataset.answer = data.answers[points][c];
        modal.style.display = "flex";

        // mark used
        box.classList.add("used");
        box.style.pointerEvents = "none";
      });
      board.appendChild(box);
    }
  });

  // ===== Show Answer =====
  showAnswerBtn.onclick = () => {
    questionText.textContent = questionText.dataset.answer;
  }

  // ===== Close Modal =====
  closeBtn.onclick = () => {
    modal.style.display = "none";
  }

  // ===== Scoreboard Buttons =====
  scoreboard.addEventListener("click", e => {
    if(e.target.classList.contains("add-btn")){
      const idx = e.target.dataset.index;
      teams[idx].score += currentQuestionValue;
      teams[idx].scoreHistory.push(currentQuestionValue); // track
      document.getElementById(`score-${idx}`).textContent = teams[idx].score;
      e.target.textContent = `+${currentQuestionValue}`;
    }
    if(e.target.classList.contains("subtract-btn")){
      const idx = e.target.dataset.index;
      const lastPoints = teams[idx].scoreHistory.pop(); // remove last
      if(lastPoints){
        teams[idx].score -= lastPoints;
        document.getElementById(`score-${idx}`).textContent = teams[idx].score;
      }
    }
  });
});