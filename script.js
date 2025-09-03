const steps = document.querySelectorAll(".step");
const allbtn_next = document.querySelectorAll(".btn");
const form = document.getElementById("form");
const error = document.querySelectorAll(".error");
const username = document.getElementById("username");
const password = document.getElementById("password");
const gmail = document.getElementById("gmail");
const remote_btn = document.getElementById("remote-btn");
const remote_fields = document.getElementById("remoteFields");
const on_site_btn = document.querySelector(
  'input[name="workmode"]:not(#remote-btn)'
);
const on_site_fields = document.getElementById("onsiteFields");

let currentStep = 0;

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle("active", i === index);
  });
  updateProgressBar();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  validation();
});

// Dispaly Error
const displayError = function (element, message) {
  const inputControler = element.parentElement;
  const errorDisplay = inputControler.querySelector(".error");
  errorDisplay.innerText = message;
  inputControler.classList.add("error");
  inputControler.classList.remove("success");
};
//Success input Data
const success = function (element) {
  const inputControler = element.parentElement;
  const errorDisplay = inputControler.querySelector(".error");
  errorDisplay.innerText = "";
  inputControler.classList.add("success");
  inputControler.classList.remove("error");
};
//Check Validtion
const validation = function () {
  const inputuserName = username.value.trim();
  const inputPasword = password.value.trim();
  const inputgmail = gmail.value.trim();
  let valid = true;
  if (inputuserName === "") {
    displayError(username, "Username is Required !");
    valid = false;
  } else {
    success(username);
  }
  if (inputPasword === "") {
    displayError(password, "Password is Required !");
    valid = false;
  } else {
    success(password);
  }
  if (inputgmail === "") {
    displayError(gmail, "Gmail is Required !");
    valid = false;
  } else if (!inputgmail.includes("@gmail.com")) {
    displayError(gmail, "Put correct Gmail is Required !");
    valid = false;
  } else {
    success(gmail);
  }
  return valid;
};

//step1 => next
const nextBtn1 = document.querySelector("#step1 .btn");
nextBtn1.addEventListener("click", (e) => {
  e.preventDefault();
  if (validation()) {
    currentStep = 1;
    showStep(currentStep);
  }
});

// step 2=> back
const backbtn = document.querySelector("#step2 .btn.secondary");
backbtn.addEventListener("click", (e) => {
  e.preventDefault();
  currentStep = 0;
  showStep(currentStep);
});

//step 2 => 3
const nextBtn2 = document.querySelector("#step2 .btn:not(.secondary)");
nextBtn2.addEventListener("click", (e) => {
  e.preventDefault();
  let valid = false;
  if (remote_btn.checked) {
    valid = validationRemote();
    console.log(valid);
  } else if (on_site_btn.checked) {
    valid = validationOn_site();
    console.log(valid);
  }

  if (valid) {
    currentStep = 2;
    showStep(currentStep);
  }
});
// Step Back 3 => 2
const backbtn2 = document.querySelector("#step3 .btn.secondary");
backbtn2.addEventListener("click", (e) => {
  e.preventDefault();
  currentStep = 1;
  showStep(currentStep);
});

//Step 3 => 4

const nextBtn3 = document.querySelector("#step3 .btn:not(.secondary)");
nextBtn3.addEventListener("click", (e) => {
  e.preventDefault();
  currentStep = 3;
  showStep(currentStep);
});

//Step  Back 4 =>3
const backbtn3 = document.querySelector("#step4 .btn.secondary");
backbtn3.addEventListener("click", (e) => {
  e.preventDefault();
  currentStep = 2;
  showStep(currentStep);
});

// Step 4
const nextBtn4 = document.querySelector("#step4 .btn:not(.secondary)");
nextBtn4.addEventListener("click", () => {
  alert("Form submitted successfully ✅");
});
//selecting remote/on-site

// Remote btn
remote_btn.addEventListener("change", () => {
  remote_fields.style.display = "block";
});

// Remote Fields
const Laptop = document.getElementById("laptop");
const Internet = document.getElementById("internet");
const Salary = document.getElementById("Salary");

//Check Validtion
const validationRemote = function () {
  const inputLatop = Laptop.value.trim();
  const inputInternet = Internet.value.trim();
  const inputSalary = Number(Salary.value.trim());
  let valid = true;
  if (inputLatop === "") {
    displayError(Laptop, "Laptop is Required !");
    valid = false;
  } else {
    success(Laptop);
  }
  if (inputInternet === "") {
    displayError(Internet, "Internet is Required !");
    valid = false;
  } else {
    success(Internet);
  }
  if (inputSalary === 0) {
    displayError(Salary, "Salary is Required !");
    valid = false;
  } else {
    success(Salary);
  }
  return valid;
};

// Onsite Fields
const locationOn_site = document.getElementById("Location");
const timing = document.getElementById("Shift");

//Check Validtion
const validationOn_site = function () {
  const inputlocation = locationOn_site.value.trim();
  const inputTiming = timing.value.trim();
  let valid = true;
  if (inputlocation === "") {
    displayError(locationOn_site, "Locations is Required !");
    valid = false;
  } else {
    success(locationOn_site);
  }
  if (inputTiming === "") {
    displayError(timing, "Timing is Required !");
    valid = false;
  } else {
    success(timing);
  }
  return valid;
};

//Progress Bar
const progressLine = document.getElementById("progressLine");
const counters = document.querySelectorAll(".step-counter");
const totalSteps = steps.length;
const updateProgressBar = function () {
  const progress = (currentStep / (totalSteps - 1)) * 100;

  progressLine.style.width = progress + "%";

  counters.forEach((cricle, i) => {
    cricle.classList.toggle("active", i <= currentStep);
  });
};
// Select one radio

const remoteOptions = remote_btn;
const onSiteOptions = on_site_btn;

remoteOptions.addEventListener("change", () => {
  if (remoteOptions.checked) {
    remote_fields.style.display = "block";
    on_site_fields.style.display = "none";
  }
});

onSiteOptions.addEventListener("change", () => {
  if (onSiteOptions.checked) {
    on_site_fields.style.display = "block";
    remote_fields.style.display = "none";
  }
});

//TextArea
const TextArea = document.getElementById("text-area");
const counterdiv = document.getElementById("word-Count");
TextArea.addEventListener("input", () => {
  let currentLength = TextArea.value.length;
  counterdiv.innerText = `${currentLength}/50`;
  if (currentLength >= 50) {
    alert(`${currentLength} Limite is reached !`);
  }
});
