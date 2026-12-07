document.getElementById("joinForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("name").value.trim();
  var mail = document.getElementById("mail").value.trim();
  var box = document.getElementById("result");

  if (name.length < 3 || mail === "" || !mail.includes("@")) {
    box.innerHTML = '<div class="alert alert-danger">' +
                    'Please enter a valid name and email.</div>';
    return;
  }
  box.innerHTML = '<div class="alert alert-success">Thank you, ' +
                  name + '! You have joined the club.</div>';
  this.reset();
});
