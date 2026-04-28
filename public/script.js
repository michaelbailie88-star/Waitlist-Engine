async function join() {
  const email = document.getElementById('email').value;

  const res = await fetch('/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email })
  });

  const data = await res.json();

  document.getElementById('status').innerText =
    data.success ? "You're in." : "Error.";
}
