// Subscription logic
function subscribe() {
  const email = document.getElementById('email').value;
  if (email) {
    alert(`Thank you for subscribing with: ${email}`);
  } else {
    alert('Please enter a valid email address.');
  }
}
