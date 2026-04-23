document.addEventListener('DOMContentLoaded', displayLeaderboard);

function saveScore(username, timeInSeconds) {
    let scores = JSON.parse(localStorage.getItem('leaderboard')) || [];
    
    scores.push({ username, time: timeInSeconds });
    scores.sort((a, b) => a.time - b.time);
    
    // Keep top 10
    if (scores.length > 10) scores = scores.slice(0, 10);
    
    localStorage.setItem('leaderboard', JSON.stringify(scores));
}

function displayLeaderboard() {
    let scores = JSON.parse(localStorage.getItem('leaderboard')) || [];
    const list = document.getElementById('leaderboard-list');
    
    if (scores.length === 0) {
        list.innerHTML = "<p style='text-align:center; padding:1rem;'>No records yet!</p>";
        return;
    }

    list.innerHTML = '';
    scores.forEach((score, i) => {
        const row = document.createElement('div');
        row.className = 'leaderboard-row';
        const formattedTime = formatTime(score.time);
        
        row.innerHTML = `
            <span>#${i + 1}</span>
            <span>${score.username}</span>
            <span>${formattedTime}</span>
        `;
        list.appendChild(row);
    });
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}