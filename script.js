function generateApp() {
  const prompt = document.getElementById("promptInput").value;
  const appDiv = document.getElementById("app");

  if (prompt.trim() === "") {
    appDiv.innerHTML = "<p>Please enter a prompt.</p>";
    return;
  }

  // For now, just show the prompt as if it generated something
  appDiv.innerHTML = `
    <h2>App Created!</h2>
    <p>Your prompt:</p>
    <blockquote>${prompt}</blockquote>
    <p>(App functionality preview will go here later)</p>
  `;
}
