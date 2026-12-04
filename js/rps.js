(() => {
  const dialog = document.getElementById("rps-modal");
  const launch = document.getElementById("rps-launch");
  const close = document.getElementById("rps-close");
  const output = document.getElementById("rps-output");
  const restart = document.getElementById("rps-restart");
  const buttons = [...dialog.querySelectorAll("[data-move]")];
  const beats = { rock: "scissors", scissors: "paper", paper: "rock" };
  const moves = Object.keys(beats);
  let player, computer, rounds;

  function log(message) {
    const line = document.createElement("div");
    line.textContent = message;
    output.append(line);
    output.scrollTop = output.scrollHeight;
  }

  function reset() {
    player = computer = rounds = 0;
    output.replaceChildren();
    log("Best of 3: pick your move.");
    buttons.forEach((button) => (button.disabled = false));
    restart.hidden = true;
  }

  function start() {
    reset();
    dialog.showModal();
    close.focus();
  }

  function play(move) {
    const reply = moves[Math.floor(Math.random() * moves.length)];
    rounds++;
    if (move === reply) {
      log(`Tie: you both picked ${move}.`);
    } else if (beats[move] === reply) {
      player++;
      log(`You win the round: ${move} beats ${reply}.`);
    } else {
      computer++;
      log(`Computer wins the round: ${reply} beats ${move}.`);
    }
    log(`Score: You ${player}, computer ${computer}.`);

    if (player === 2 || computer === 2 || rounds === 3) {
      buttons.forEach((button) => (button.disabled = true));
      log(player > computer ? "You win the match!" : computer > player ? "Computer wins the match." : "The match is a tie.");
      restart.hidden = false;
      restart.focus();
    }
  }

  launch.addEventListener("click", start);
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => launch.focus());
  restart.addEventListener("click", () => {
    reset();
    buttons[0].focus();
  });
  buttons.forEach((button) =>
    button.addEventListener("click", () => play(button.dataset.move))
  );

  if (new URLSearchParams(location.search).get("playRPS") === "1") {
    start();
  }
})();
