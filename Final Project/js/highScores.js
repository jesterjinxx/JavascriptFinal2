window.addEventListener("DOMContentLoaded", function () {
    loadScores();

    const clearBtn = document.getElementById("clearScores");

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            localStorage.removeItem("dodgeHighScore");
            localStorage.removeItem("reactionHighScore");
            loadScores();
        });
    }
});

function loadScores() {
    let dodge = localStorage.getItem("dodgeHighScore");
    let reaction = localStorage.getItem("reactionHighScore");

    if (!dodge) {
        dodge = 0;
    }

    if (!reaction) {
        reaction = 0;
    }

    document.getElementById("dodgeScore").textContent = dodge;
    document.getElementById("reactionScore").textContent = reaction;
}