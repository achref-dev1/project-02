function verif() {
  const username = document.getElementById("username").value;
  const age = document.getElementById("age").value;
  const gender = document.getElementsByName("gender");
  const city = document.getElementById("city").value;
  const football = document.getElementById("football").checked;
  const cricket = document.getElementById("cricket").checked;
  const rugby = document.getElementById("rugby").checked;
  const tennis = document.getElementById("tennis").checked;
  const golf = document.getElementById("golf").checked;

  if (username === "") {
    alert("Please enter your username");
    return false;
  }

  if (!alpha(username)) {
    alert("Username must contain only letters");
    return false;
  }

  if (!spaces(username)) {
    alert("Username must contain only one space");
    return false;
  }

  if (username.length < 3) {
    alert("Username must have at least 3 letters");
    return false;
  }

  if (username.length > 11) {
    alert("Username must have maximum 11 letters");
    return false;
  }

  if (age === "") {
    alert("Please enter your age");
    return false;
  }

  if (age < 10) {
    alert("Age must be at least 10");
    return false;
  }

  if (age > 100) {
    alert("Age must be maximum 100");
    return false;
  }

  if (!gender[0].checked && !gender[1].checked) {
    alert("Please select your gender");
    return false;
  }

  if (city === "") {
    alert("Please select your city");
    return false;
  }

  if (!football && !cricket && !rugby && !tennis && !golf) {
    alert("Please select at least one sport");
    return false;
  }

  alert("Registration successful!");
}

function alpha(ch) {
  for (let i = 0; i < ch.length; i++) {
    if (
      (ch[i] < 'A' || ch[i] > 'Z') &&
      (ch[i] < 'a' || ch[i] > 'z') &&
      ch[i] !== " "
    ) {
      return false;
    }
  }
  return true;
}

function spaces(ch) {
  let space = 0;
  for (let i = 0; i < ch.length; i++) {
    if (ch[i] === " ") {
      space++;
    }
  }
  if (space === 1 || space === 0) {
    return true;
  }else {
    return false
  }
}