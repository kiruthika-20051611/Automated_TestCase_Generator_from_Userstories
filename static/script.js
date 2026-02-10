function generateTestCase() {
    const story = document.getElementById("story").value;

    fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ story: story })
    })
    .then(response => response.json())
    .then(data => {
        let output = "";
        data.forEach((tc, index) => {
            output += `<h3>Test Case ${index + 1}</h3>`;
            output += `<b>Title:</b> ${tc.title}<br>`;
            output += `<b>Steps:</b><ol>`;
            tc.steps.forEach(step => {
                output += `<li>${step}</li>`;
            });
            output += `</ol>`;
            output += `<b>Expected Result:</b> ${tc.expected}<br><br>`;
        });
        document.getElementById("output").innerHTML = output;
    });
}