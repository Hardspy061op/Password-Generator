const weakPassBtn = document.getElementById("weak-pass");
const strongPassBtn = document.getElementById("strong-pass");
const superStrongPassBtn = document.getElementById("super-strong-pass");
const funnyPassBtn = document.getElementById("funny-pass");

class Password {
  constructor(length) {
    this.length = length;
    this.lowerWord = "abcdefghijklmnopqrstuvwxyz";
    this.specialChar = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    this.upperWord = this.lowerWord.toUpperCase();
    this.number = "0123456789";
    this.character = this.lowerWord + this.specialChar;
  }
  randomChars() {
    if (Math.random() < 0.7) {
      return this.randomCharsFrom(this.lowerWord);
    }
    return this.randomCharsFrom(this.specialChar);
  }
  randomCharsFrom(letter) {
    return letter[Math.floor(Math.random() * letter.length)];
  }
  randomIndex(character) {
    return Math.floor(Math.random() * character.length);
  }
  generate() {
    let result = "";
    result += this.randomCharsFrom(this.lowerWord);
    result += this.randomCharsFrom(this.specialChar);
    for (let i = 2; i < this.length; i++) {
      result += this.randomCharsFrom(
        this.character[this.randomIndex(this.character)],
      );
    }
    return result;
  }
}
class StrongPass extends Password {
  constructor(length) {
    super(length);
    this.character =
      this.lowerWord + this.upperWord + this.number + this.specialChar;
  }
  randomChars() {
    if (Math.random() < 0.7) {
      return this.randomCharsFrom(this.lowerWord);
    } else if (Math.random() < 0.5) {
      return this.randomCharsFrom(this.upperWord);
    }
    return this.randomCharsFrom(this.specialChar);
  }
  generate() {
    let result = "";
    result += this.randomCharsFrom(this.lowerWord);
    result += this.randomCharsFrom(this.specialChar);
    result += this.randomCharsFrom(this.upperWord);
    result += this.randomCharsFrom(this.number);
    for (let i = 4; i < this.length; i++) {
      result += this.randomCharsFrom(
        this.character[this.randomIndex(this.character)],
      );
    }
    return result;
  }
}
class SuperStrongPass extends StrongPass {
  randomChars() {}
}
class FunnyPass {
  generate() {
    const funnyPasswords = [
      "Password123",
      "ILovePotatoes",
      "MomIsWatching",
      "404BrainNotFound",
      "NoobDetected",
      "BananaOnWifi",
      "BroForgotAgain",
      "DefinitelyNot123",
      "ChickenNugget99",
      "CtrlAltDelicious",
      "Error404Life",
      "IamNotARobot",
      "KeyboardWarrior",
      "WifiIsMyLife",
      "PotatoKing007",
      "OopsWrongPassword",
      "CryingInBinary",
      "LoadingMyBrain",
      "UnpaidGamer",
      "SirLaughsALot",
      "InfiniteHomework",
      "NotYourPassword",
      "CactusWithGlasses",
      "SleepySloth69",
      "TheLastBrainCell",
      "WhySoSerious",
      "GoogleMeMaybe",
      "404Motivation",
      "SneakyPickle",
      "DancingPotato",
      "LaggingLegend",
      "NoInternetNoLife",
      "OopsIDidItAgain",
      "KeyboardSmash",
      "ProfessionalNoob",
      "ShrekIsLove",
      "SussyBaka123",
      "BroNeedsUpdate",
      "DefinitelyAHuman",
      "MyCatIsAdmin",
      "Password.exe",
      "BrainHasStopped",
      "CertifiedGoofball",
      "OopsAllErrors",
      "OnePercentBattery",
      "EatSleepDebug",
      "IAmTheBug",
      "404SleepNotFound",
      "WhoNeedsSleep",
      "MissionUnpossible",
    ];
    return funnyPasswords[Math.floor(Math.random() * funnyPasswords.length)];
  }
}

let weakPass = new Password(8);
let strongPass = new StrongPass(12);
let superStrongPass = new SuperStrongPass(12);
let funnyPass = new FunnyPass();

weakPassBtn.addEventListener("click", () => {
  showPass(weakPass.generate(), "Weak");
});

strongPassBtn.addEventListener("click", () => {
  showPass(strongPass.generate(), "Strong");
});

superStrongPassBtn.addEventListener("click", () => {
  showPass(superStrongPass.generate(), "Super Strong");
});

funnyPassBtn.addEventListener("click", () => {
  showPass(funnyPass.generate(), "Funny");
});

const showPass = function (pass, type) {
  let result = document.querySelector("#result");
  const passDiv = document.createElement("div");
  passDiv.setAttribute("class", "pass");
  const heading = document.createElement("h1");
  heading.setAttribute("id", "main-result");
  heading.textContent = pass;
  result.appendChild(passDiv);
  passDiv.appendChild(heading);
  const para = document.createElement("p");
  para.setAttribute("id", "para");
  para.textContent = type;
  passDiv.appendChild(para);
  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.setAttribute("class", "material-symbols-outlined");
  delBtn.setAttribute("id", "del-btn");
  passDiv.appendChild(delBtn);
  delBtn.textContent = "delete";
  const copyBtn = document.createElement("button");
  copyBtn.setAttribute("id", "copy-btn");
  copyBtn.setAttribute("class", "material-symbols-outlined");
  copyBtn.textContent = "content_copy";
  passDiv.appendChild(copyBtn);
  result.scrollTop = result.scrollHeight;
  delBtn.addEventListener("click", () => {
    passDiv.remove();
  });
  copyBtn.addEventListener("click", function () {
    navigator.clipboard.writeText(heading.textContent);
  });
};
