const textareaEl = document.querySelector(".textarea");
const stat_numberEl = document.querySelector(".stat__number--words");
const stat_characterEl = document.querySelector(".stat__number--characters");
const stat_twitterEl = document.querySelector(".stat__number--twitter");
const stat_facebookEl = document.querySelector(".stat__number--facebook");

const inputHandler = () => {
  if (textareaEl.value.includes("<script>")) {
    alert("ops wrong value!!!");
    textareaEl.value = textareaEl.value.replace("<script>", "");
  }
  //calculate character
  let stat_character = textareaEl.value.length;
  stat_characterEl.textContent = stat_character;

  //calculate word
  let stat_number = textareaEl.value.split(" ").length;

  if (textareaEl.value.length === 0) {
    stat_number = 0;
  }
  stat_numberEl.textContent = stat_number;

  //calculate twitter
  let stat_twitter = 280 - stat_character;
  if (stat_twitter < 0) {
    stat_twitterEl.classList.add("stat__number--limit");
  } else {
    stat_twitterEl.classList.remove("stat__number--limit");
  }
  stat_twitterEl.textContent = stat_twitter;

  //calculate facebook
  let stat_facebook = 2800 - stat_character;
  if (stat_facebook < 0) {
    stat_facebookEl.classList.add("stat__number--limit");
  } else {
    stat_facebookEl.classList.remove("stat__number--limit");
  }
  stat_facebookEl.textContent = stat_facebook;
};

textareaEl.addEventListener("input", inputHandler);
