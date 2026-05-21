const story = {

  // ================= MENU =================

  menu: {
    question: "Choose a life situation",

    choices: [

      {
        text: "⏰ Your alarm rings at 6:30 AM",
        next: "alarmStart"
      },

      {
        text: "📱 Your friend asks for help",
        next: "friendStart"
      },

      {
        text: "📚 You fail an important test",
        next: "testStart"
      },

      {
        text: "🎉 You get invited to a party",
        next: "partyStart"
      },

      {
        text: "💸 You suddenly receive €500",
        next: "moneyStart"
      }

    ]
  },



  // ================= ALARM STORY =================

  alarmStart: {
    question: "What do you do?",

    choices: [

      {
        text: "Hit snooze",
        next: "alarmYear1"
      },

      {
        text: "Wake up immediately",
        next: "productiveYear1"
      },

      {
        text: "Check your phone",
        next: "phoneYear1"
      }

    ]
  },



  // ===== 1 YEAR LATER =====

  alarmYear1: {
    year: "1 YEAR LATER",
    text: "You slowly develop habits of procrastination and begin rushing through important moments.",

    nextSituation: "alarmSituation2"
  },

  productiveYear1: {
    year: "1 YEAR LATER",
    text: "Your discipline improves and people begin seeing you as responsible and reliable.",

    nextSituation: "productiveSituation2"
  },

  phoneYear1: {
    year: "1 YEAR LATER",
    text: "Your attention span decreases because social media distracts you constantly.",

    nextSituation: "phoneSituation2"
  },



  // ===== SECOND SITUATIONS =====

  alarmSituation2: {
    question: "Your deadlines begin piling up and stress increases.",

    choices: [

      {
        text: "Start organizing your time",
        next: "organizedYear2"
      },

      {
        text: "Ignore the problem",
        next: "stressYear2"
      },

      {
        text: "Ask friends for help",
        next: "supportYear2"
      }

    ]
  },



  productiveSituation2: {
    question: "Teachers notice your effort and offer new opportunities.",

    choices: [

      {
        text: "Apply for scholarships",
        next: "scholarshipYear2"
      },

      {
        text: "Help mentor younger students",
        next: "mentorYear2"
      },

      {
        text: "Focus only on grades",
        next: "isolatedYear2"
      }

    ]
  },



  phoneSituation2: {
    question: "You spend more time online than in real life.",

    choices: [

      {
        text: "Reduce screen time",
        next: "balanceYear2"
      },

      {
        text: "Become a content creator",
        next: "creatorYear2"
      },

      {
        text: "Continue unhealthy habits",
        next: "burnoutYear2"
      }

    ]
  },



  // ===== 2 YEARS LATER =====

  organizedYear2: {
    year: "2 YEARS LATER",
    text: "You slowly improve your habits and become much more dependable.",

    nextSituation: "finalSituation"
  },

  stressYear2: {
    year: "2 YEARS LATER",
    text: "Ignoring responsibilities creates anxiety and lowers your confidence.",

    nextSituation: "finalSituation"
  },

  supportYear2: {
    year: "2 YEARS LATER",
    text: "Strong friendships help you emotionally survive difficult periods.",

    nextSituation: "finalSituation"
  },



  scholarshipYear2: {
    year: "2 YEARS LATER",
    text: "Your academic success opens opportunities you once thought were impossible.",

    nextSituation: "finalSituation"
  },

  mentorYear2: {
    year: "2 YEARS LATER",
    text: "Helping others improves your leadership and communication skills.",

    nextSituation: "finalSituation"
  },

  isolatedYear2: {
    year: "2 YEARS LATER",
    text: "Your achievements grow, but you slowly become emotionally distant from others.",

    nextSituation: "finalSituation"
  },



  balanceYear2: {
    year: "2 YEARS LATER",
    text: "Balancing technology and real life improves your mental health greatly.",

    nextSituation: "finalSituation"
  },

  creatorYear2: {
    year: "2 YEARS LATER",
    text: "Your online creativity begins opening unexpected opportunities.",

    nextSituation: "finalSituation"
  },

  burnoutYear2: {
    year: "2 YEARS LATER",
    text: "Too much screen time damages your motivation and daily routine.",

    nextSituation: "finalSituation"
  },



  // ===== FINAL SITUATION =====

  finalSituation: {
    question: "An important future opportunity appears in your life.",

    choices: [

      {
        text: "Move abroad",
        next: "abroadEnding"
      },

      {
        text: "Stay close to family",
        next: "stableEnding"
      },

      {
        text: "Start your own project",
        next: "startupEnding"
      }

    ]
  },



  // ===== FINAL ENDINGS =====

  abroadEnding: {
    year: "5 YEARS LATER",
    ending: true,

    text: "Moving abroad changes your perspective completely. You become more independent, confident, and open-minded."
  },

  stableEnding: {
    year: "5 YEARS LATER",
    ending: true,

    text: "You build a peaceful and emotionally stable life surrounded by familiar people."
  },

  startupEnding: {
    year: "5 YEARS LATER",
    ending: true,

    text: "Your independent ideas slowly grow into a meaningful future career."
  },



  // ================= FRIEND STORY =================

  friendStart: {
    question: "Your friend texts saying they are struggling mentally.",

    choices: [

      {
        text: "Call them immediately",
        next: "friendYear1"
      },

      {
        text: "Reply later",
        next: "replyYear1"
      },

      {
        text: "Ignore the message",
        next: "ignoreYear1"
      }

    ]
  },



  friendYear1: {
    year: "1 YEAR LATER",
    text: "Your friendship becomes much deeper because you supported them during a difficult time.",

    nextSituation: "friendSituation2"
  },

  replyYear1: {
    year: "1 YEAR LATER",
    text: "Your friend slowly becomes emotionally distant.",

    nextSituation: "friendSituation2"
  },

  ignoreYear1: {
    year: "1 YEAR LATER",
    text: "You lose touch after missing an important moment in their life.",

    nextSituation: "friendSituation2"
  },



  friendSituation2: {
    question: "Years later, your friend offers you a major opportunity.",

    choices: [

      {
        text: "Accept the opportunity",
        next: "careerYear2"
      },

      {
        text: "Stay where you are comfortable",
        next: "comfortYear2"
      },

      {
        text: "Start something independently",
        next: "independentYear2"
      }

    ]
  },



  careerYear2: {
    year: "2 YEARS LATER",
    text: "The opportunity helps you discover a completely new career direction.",

    nextSituation: "friendFinalSituation"
  },

  comfortYear2: {
    year: "2 YEARS LATER",
    text: "Your life remains stable, though you sometimes wonder about missed risks.",

    nextSituation: "friendFinalSituation"
  },

  independentYear2: {
    year: "2 YEARS LATER",
    text: "Working independently makes you more creative and ambitious.",

    nextSituation: "friendFinalSituation"
  },



  friendFinalSituation: {
    question: "A major life decision appears unexpectedly.",

    choices: [

      {
        text: "Take the risk",
        next: "riskEnding"
      },

      {
        text: "Choose safety",
        next: "safeEnding"
      },

      {
        text: "Delay your decision",
        next: "delayEnding"
      }

    ]
  },



  riskEnding: {
    year: "5 YEARS LATER",
    ending: true,

    text: "Taking risks completely changes your future and helps you grow beyond your comfort zone."
  },

  safeEnding: {
    year: "5 YEARS LATER",
    ending: true,

    text: "Choosing stability gives you peace, consistency, and emotional security."
  },

  delayEnding: {
    year: "5 YEARS LATER",
    ending: true,

    text: "Fear of uncertainty causes opportunities to slowly disappear from your life."
  },



  // ================= TEST STORY =================

  testStart: {
    question: "How do you react to failing the test?",

    choices: [

      {
        text: "Study harder",
        next: "testYear1"
      },

      {
        text: "Cheat next time",
        next: "cheatYear1"
      },

      {
        text: "Give up trying",
        next: "giveUpYear1"
      }

    ]
  },



  testYear1: {
    year: "1 YEAR LATER",
    text: "Your discipline improves and your grades slowly begin rising.",

    nextSituation: "testSituation2"
  },

  cheatYear1: {
    year: "1 YEAR LATER",
    text: "You become dependent on shortcuts and constantly fear getting caught.",

    nextSituation: "testSituation2"
  },

  giveUpYear1: {
    year: "1 YEAR LATER",
    text: "Your motivation slowly decreases and school becomes emotionally exhausting.",

    nextSituation: "testSituation2"
  },



  testSituation2: {
    question: "A future education opportunity appears.",

    choices: [

      {
        text: "Apply abroad",
        next: "abroadTestYear2"
      },

      {
        text: "Stay close to home",
        next: "homeTestYear2"
      },

      {
        text: "Take a gap year",
        next: "gapTestYear2"
      }

    ]
  },



  abroadTestYear2: {
    year: "2 YEARS LATER",
    text: "Living somewhere new completely changes your confidence and independence.",

    nextSituation: "testFinalSituation"
  },

  homeTestYear2: {
    year: "2 YEARS LATER",
    text: "Being close to family gives emotional support and stability.",

    nextSituation: "testFinalSituation"
  },

  gapTestYear2: {
    year: "2 YEARS LATER",
    text: "Taking time for yourself helps you better understand your future goals.",

    nextSituation: "testFinalSituation"
  },



  testFinalSituation: {
    question: "An unexpected career opportunity appears.",

    choices: [

      {
        text: "Take the opportunity",
        next: "careerEnding"
      },

      {
        text: "Choose safety",
        next: "safeEnding"
      },

      {
        text: "Delay the decision",
        next: "delayEnding"
      }

    ]
  },



  careerEnding: {
    year: "5 YEARS LATER",
    ending: true,

    text: "One small academic decision completely changes your future career path."
  },



  // ================= PARTY STORY =================

  partyStart: {
    question: "You are invited to a huge party before an important day.",

    choices: [

      {
        text: "Go all night",
        next: "partyYear1"
      },

      {
        text: "Stay home",
        next: "restYear1"
      },

      {
        text: "Go for a short time",
        next: "balancePartyYear1"
      }

    ]
  },



  partyYear1: {
    year: "1 YEAR LATER",
    text: "Too many sleepless nights begin affecting your focus and energy.",

    nextSituation: "partySituation2"
  },

  restYear1: {
    year: "1 YEAR LATER",
    text: "Your routines become healthier and more organized.",

    nextSituation: "partySituation2"
  },

  balancePartyYear1: {
    year: "1 YEAR LATER",
    text: "You learn how to balance responsibility and fun more successfully.",

    nextSituation: "partySituation2"
  },



  partySituation2: {
    question: "Your social circle begins influencing your future goals.",

    choices: [

      {
        text: "Surround yourself with ambitious people",
        next: "ambitiousYear2"
      },

      {
        text: "Stay with toxic friendships",
        next: "toxicYear2"
      },

      {
        text: "Focus only on yourself",
        next: "aloneYear2"
      }

    ]
  },



  ambitiousYear2: {
    year: "2 YEARS LATER",
    text: "Your environment motivates you to grow and improve constantly.",

    nextSituation: "partyFinalSituation"
  },

  toxicYear2: {
    year: "2 YEARS LATER",
    text: "Negative influences slowly damage your confidence and motivation.",

    nextSituation: "partyFinalSituation"
  },

  aloneYear2: {
    year: "2 YEARS LATER",
    text: "You become independent but emotionally disconnected from others.",

    nextSituation: "partyFinalSituation"
  },



  partyFinalSituation: {
    question: "A major life change appears unexpectedly.",

    choices: [

      {
        text: "Take a risk",
        next: "riskEnding"
      },

      {
        text: "Choose comfort",
        next: "stableEnding"
      },

      {
        text: "Create your own path",
        next: "startupEnding"
      }

    ]
  },



  // ================= MONEY STORY =================

  moneyStart: {
    question: "You suddenly receive €500.",

    choices: [

      {
        text: "Save it",
        next: "saveYear1"
      },

      {
        text: "Spend it immediately",
        next: "spendYear1"
      },

      {
        text: "Learn a new skill",
        next: "skillYear1"
      }

    ]
  },



  saveYear1: {
    year: "1 YEAR LATER",
    text: "You slowly develop healthier financial habits and become more responsible.",

    nextSituation: "moneySituation2"
  },

  spendYear1: {
    year: "1 YEAR LATER",
    text: "Impulsive spending creates more stress later.",

    nextSituation: "moneySituation2"
  },

  skillYear1: {
    year: "1 YEAR LATER",
    text: "The skill you started learning unexpectedly becomes useful later.",

    nextSituation: "moneySituation2"
  },



  moneySituation2: {
    question: "A future career opportunity appears.",

    choices: [

      {
        text: "Invest in yourself",
        next: "investYear2"
      },

      {
        text: "Play it safe",
        next: "safeMoneyYear2"
      },

      {
        text: "Start freelancing",
        next: "freelanceYear2"
      }

    ]
  },



  investYear2: {
    year: "2 YEARS LATER",
    text: "Your self-investment improves your confidence and opportunities.",

    nextSituation: "moneyFinalSituation"
  },

  safeMoneyYear2: {
    year: "2 YEARS LATER",
    text: "Your careful choices create stability and predictability.",

    nextSituation: "moneyFinalSituation"
  },

  freelanceYear2: {
    year: "2 YEARS LATER",
    text: "Working independently makes you more creative and adaptable.",

    nextSituation: "moneyFinalSituation"
  },



  moneyFinalSituation: {
    question: "An important future decision appears.",

    choices: [

      {
        text: "Take the opportunity",
        next: "careerEnding"
      },

      {
        text: "Stay comfortable",
        next: "stableEnding"
      },

      {
        text: "Build something yourself",
        next: "startupEnding"
      }

    ]
  }

};



// ================= WEBSITE LOGIC =================

let currentScene = "menu";

const questionElement = document.getElementById("question");

const buttonsContainer = document.querySelector(".buttons");

const resultContainer = document.getElementById("resultContainer");

const restartBtn = document.getElementById("restartBtn");



function loadScene() {

  const scene = story[currentScene];

  buttonsContainer.innerHTML = "";



  if (scene.question) {

    questionElement.textContent = scene.question;

    resultContainer.innerHTML = "";



    scene.choices.forEach(choice => {

      const button = document.createElement("button");

      button.textContent = choice.text;

      button.onclick = () => choose(choice);

      buttonsContainer.appendChild(button);

    });

  }

  else {

    questionElement.textContent = "";



    resultContainer.innerHTML = `
      <div class="result final">
        <h3>${scene.year}</h3>
        <p>${scene.text}</p>
      </div>
    `;



    if (scene.ending) {

      restartBtn.classList.remove("hidden");

      return;
    }



    const nextButton = document.createElement("button");

    nextButton.textContent = "Continue";



    nextButton.onclick = () => {

      currentScene = scene.nextSituation;

      loadScene();

    };



    buttonsContainer.innerHTML = "";

    buttonsContainer.appendChild(nextButton);

  }

}



function choose(choice) {

  currentScene = choice.next;

  loadScene();

}



restartBtn.addEventListener("click", () => {

  currentScene = "menu";

  resultContainer.innerHTML = "";

  restartBtn.classList.add("hidden");

  loadScene();

});



loadScene();