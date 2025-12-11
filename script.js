
let GameIsOn = false;       
let StartTime = 0;          
let GameSpeedClock;         
let AtlasAnimationClock;    
let AtlasEnergy = 100;       
let EnergyDrainRate = 2.0;   
let EnergyGainAmount = 5;    
const TimeMultiplier = 1.5;  

const AtlasGuy = document.getElementById('atlas');
const PoseNames = {
  STILL_POSE: 'images/pos1.png',
  EASY_STRAIN_POSE: 'images/pos2.png', 
  MID_STRAIN_POSE: 'images/pos4.png',  
  HARD_STRAIN_POSE: 'images/pos5.png', 
  FALL_DOWN_POSE: 'images/fail.png'
};
const HardModeTime = 10000;

const TimeCounterDisplay = document.getElementById('timer');
const StartMessageScreen = document.getElementById('message');
const EndGameScreen = document.getElementById('game-over-screen');
const FinalScoreText = document.getElementById('final-time');
const EnergyBar = document.getElementById('stamina-bar');


function SetAtlasPose(ImageFile) {
    AtlasGuy.src = ImageFile;
}

function ChangeEnergy(AmountToChange) {

  AtlasEnergy = Math.min(100, Math.max(0, AtlasEnergy + AmountToChange));
  EnergyBar.style.width = `${AtlasEnergy}%`;
  

  if (AtlasEnergy <= 0) {
      StopTheGame();
      return;
  } else if (AtlasEnergy > 70) {
      SetAtlasPose(PoseNames.EASY_STRAIN_POSE);
  } else if (AtlasEnergy > 30) {
      SetAtlasPose(PoseNames.MID_STRAIN_POSE);
  } else {
      SetAtlasPose(PoseNames.HARD_STRAIN_POSE);
  }
}

function MakeAtlasTired() {
  if (!GameIsOn) return;
  ChangeEnergy(-EnergyDrainRate); 
  
  const TimePassed = Date.now() - StartTime;
  if (TimePassed > HardModeTime) EnergyDrainRate = 2.2; 
}

function StartAtlasMoving() {
    clearInterval(AtlasAnimationClock);
    AtlasAnimationClock = setInterval(() => {
        if (!GameIsOn) return;
        ChangeEnergy(0); 
    }, 500); 
}


function StartTheGame() {
  if (GameIsOn) return;
  GameIsOn = true;
  AtlasEnergy = 100;
  EnergyDrainRate = 2.0; 
  TimeCounterDisplay.textContent = '00.00';


  let CountdownNumber = 3;
  StartMessageScreen.classList.remove('hidden');
  StartMessageScreen.innerHTML = `<h1>Get Ready...</h1><p>Starting in ${CountdownNumber}</p>`;
  
  const CountdownTimer = setInterval(() => {
    CountdownNumber--;
    if (CountdownNumber > 0) {
      StartMessageScreen.innerHTML = `<h1>Get Ready...</h1><p>Starting in ${CountdownNumber}</p>`;
    } else {
      clearInterval(CountdownTimer);
      
      StartMessageScreen.innerHTML = ''; 
      StartMessageScreen.classList.add('hidden'); 
      
      EndGameScreen.classList.add('hidden');
      StartTime = Date.now();
      
      GameSpeedClock = setInterval(() => {
        const CurrentRealTime = Date.now() - StartTime;
        const FastScoreTime = CurrentRealTime * TimeMultiplier; 
        
        TimeCounterDisplay.textContent = (FastScoreTime / 1000).toFixed(2);
        MakeAtlasTired(); 
      }, 50);
      StartAtlasMoving(); 
    }
  }, 1000); 
}

function StopTheGame() {
  if (!GameIsOn) return;
  GameIsOn = false;
  clearInterval(GameSpeedClock);
  clearInterval(AtlasAnimationClock);
  
  SetAtlasPose(PoseNames.FALL_DOWN_POSE); 
  
  FinalScoreText.textContent = `You held the world for ${TimeCounterDisplay.textContent} seconds!`;
  EndGameScreen.classList.remove('hidden');
}

function ResetGame() {
  GameIsOn = false;
  AtlasEnergy = 100;
  TimeCounterDisplay.textContent = '00.00';
  

  StartMessageScreen.classList.remove('hidden'); 
  StartMessageScreen.innerHTML = `<h1>Atlas's Burden</h1><p>Tap the SPACEBAR to keep Atlas strong!</p><p>Press SPACE to start.</p>`;


  EndGameScreen.classList.add('hidden'); 
  
  SetAtlasPose(PoseNames.STILL_POSE);
  EnergyBar.style.width = '100%';
}

document.addEventListener('keyup', (event) => {
  if (event.code === 'Space') {
    event.preventDefault();
    
    if (!GameIsOn) {
 
      if (!StartMessageScreen.classList.contains('hidden')) {
          StartTheGame();
      }
    } else {

      ChangeEnergy(EnergyGainAmount);
    }
  }
});

document.addEventListener('keydown', (event) => {
    if (event.code === 'KeyR' && !GameIsOn) {
        ResetGame();
    }
});


ResetGame();