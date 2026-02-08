let homeScore = 0
let guestScore = 0

let homeScoreEl = document.getElementById("home-score-el")
let guestScoreEl = document.getElementById("guest-score-el")

function addScore(team, points) {
    if (team === 'home') {
        homeScore += points
        homeScoreEl.textContent = homeScore
    } else {
        guestScore += points
        guestScoreEl.textContent = guestScore
    }
    highlightLeader()
}

function resetGame() {
    homeScore = 0
    guestScore = 0
    homeScoreEl.textContent = 0
    guestScoreEl.textContent = 0
    homeScoreEl.classList.remove("winning")
    guestScoreEl.classList.remove("winning")
}

// Stretch Goal: Highlight the leader
function highlightLeader() {
    homeScoreEl.classList.remove("winning")
    guestScoreEl.classList.remove("winning")

    if (homeScore > guestScore) {
        homeScoreEl.classList.add("winning")
    } else if (guestScore > homeScore) {
        guestScoreEl.classList.add("winning")
    }
}