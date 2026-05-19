function performSearch() {
    const query = document.getElementById('searchInput').value;
    if (query.trim() === "") {
        alert("Please enter a skill or service to search for!");
    } else {
        alert(`Searching for: "${query}"... \n(This would redirect to search results in a real app)`);
    }
}

function navigateToStudentOptionsPage(event) {
    event.preventDefault();
    window.location.href = 'student-options.html';
}

function chooseStudentOption(option) {
    if (option === 'tcm') {
        window.location.href = 'main.html';
    } else {
        window.location.href = 'job-request.html';
    }
}

function sendJobRequest(event) {
    event.preventDefault();
    window.location.href = 'talent-discovery.html';
}

function findMoreTalent(event) {
    event.preventDefault();
    window.location.href = 'student-options.html';
}

const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}
