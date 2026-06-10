function checkPassword() {

    const password =
        document.getElementById("password").value;

    fetch("/analyze", {
        method: "POST",
        headers: {
            "Content-Type":
            "application/json"
        },
        body: JSON.stringify({
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {

        document.getElementById("strength")
        .innerHTML =
        "Strength: " + data.strength;

        let suggestions = "";

        data.suggestions.forEach(item => {
            suggestions += `<li>${item}</li>`;
        });

        document.getElementById("suggestions")
        .innerHTML = suggestions;
    });
}