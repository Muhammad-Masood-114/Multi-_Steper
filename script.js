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
const radio_other = document.getElementById("radio-other");
const other_gender_input = document.getElementById("other-input-gender");
const other_gender_div = document.getElementById("otherGenderWrapper");

const genderGroup = document.getElementById("genderGroup");
const genderError = document.getElementById("genderError");
const otherGenderError = document.getElementById("otherGenderError");
const workModeError = document.getElementById("workModeError");

const inputAge = document.getElementById("age-input");
const inputText = document.getElementById("text-area");
let emailReg = /^[a-zA-Z0-9._%+-]+@gmail.com$/;

const skillError = document.getElementById("SkillsError");
const select_Country_Error = document.getElementById("select-Country");

document.addEventListener("DOMContentLoaded", () => {
  let currentStep = 0;
  function showStep(index) {
    steps.forEach((step, i) => {
      step.classList.toggle("active", i === index);
    });
    updateProgressBar();
  }

  const handleNext = function () {
    let valid = false;
    if (currentStep === 0) valid = validationStep1();
    else if (currentStep === 1) valid = validationStep2();
    else if (currentStep === 2) valid = validationStep3();
    else {
      valid = true;
    }
    if (valid && currentStep < steps.length - 1) {
      currentStep++;
      if (currentStep === 3) {
        const bioValue = document.getElementById("text-area").value;
        document.getElementById("bio-div").innerText = bioValue;
      }
      showStep(currentStep);
    }
  };
  const handleBack = function () {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  };

  document.querySelectorAll(".btn-next").forEach((btn) => {
    btn.addEventListener("click", handleNext);
  });

  document.querySelectorAll(".btn-prev ").forEach((btn) => {
    btn.addEventListener("click", handleBack);
  });

  // Dispaly Error
  const displayError = function (element, message) {
    const inputControler = element.parentElement;
    const errorDisplay = inputControler.querySelector(".error");
    errorDisplay.innerText = message;
    inputControler.classList.add("error");
    inputControler.classList.remove("success");
  };
  const displayErrorGroup = (errorId, message) => {
    const errorDisplay = document.getElementById(errorId);
    if (errorDisplay) errorDisplay.innerText = message;
  };

  //Success input Data
  const success = function (element) {
    const inputControler = element.parentElement;
    const errorDisplay = inputControler.querySelector(".error");
    errorDisplay.innerText = "";
    inputControler.classList.add("success");
    inputControler.classList.remove("error");
  };
  const successGroup = (errorId) => {
    const errorDisplay = document.getElementById(errorId);
    if (errorDisplay) errorDisplay.innerText = "";
  };
  //Check Validtion 1st step
  const validationStep1 = function () {
    const selectGender = document.querySelector('input[name="gender"]:checked');

    const inputuserName = username.value.trim();
    const inputPasword = password.value.trim();
    const inputgmail = gmail.value.trim();
    const otherGender = other_gender_input.value.trim();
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
    } else if (inputPasword.length < 8) {
      displayError(password, "Password at Least base on 8 Digit !");
      valid = false;
    } else {
      success(password);
    }

    if (inputgmail === "") {
      displayError(gmail, "Gmail is Required !");
      valid = false;
    } else if (!inputgmail.match(emailReg)) {
      displayError(gmail, "Put correct Gmail is Required !");
      valid = false;
    } else {
      success(gmail);
    }

    if (!selectGender) {
      displayErrorGroup("genderError", "Please select gender!");
      valid = false;
    } else {
      successGroup("genderError");
    }
    if (selectGender.value === "Other") {
      if (otherGender === "") {
        displayErrorGroup("otherGenderError", "Please type your gender !");
        valid = false;
      } else {
        successGroup("otherGenderError");
      }
    } else {
      successGroup("otherGenderError");
    }

    return valid;
  };
  radio_other.addEventListener("change", () => {
    other_gender_div.style.display = "block";
  });
  const genderRadio = document.querySelectorAll('input[name="gender"]');
  genderRadio.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio_other.checked) {
        other_gender_div.style.display = "block";
      } else {
        other_gender_div.style.display = "none";
        other_gender_input.value = "";
      }
    });
  });

  const validationStep2 = function () {
    const skills = document.querySelectorAll(`input[name="skill"]:checked`);

    let valid = true;
    if (remote_btn.checked) {
      valid = validationRemote();
      successGroup("workModeError");
    } else if (on_site_btn.checked) {
      valid = validationOn_site();
      successGroup("workModeError");
    } else {
      displayErrorGroup("workModeError", "Please select at least one skill!");
      valid = false;
    }

    if (skills.length === 0) {
      displayErrorGroup("SkillsError", "Please select at least one skill!");
      valid = false;
    } else {
      successGroup("skills");
    }
    return valid;
  };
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
  const maxLength = TextArea.getAttribute("maxlength");
  TextArea.addEventListener("input", () => {
    let currentLength = TextArea.value.length;
    counterdiv.innerText = `${currentLength}/${maxLength}`;
    if (currentLength >= 50) {
      alert(`${currentLength} Limite is reached !`);
    }
  });
  //step 3 validation
  const validationStep3 = function () {
    const select_Country = document.getElementById("Country");
    let age = inputAge.value.trim();
    let bio = inputText.value.trim();
    let valid = true;
    if (age === "") {
      displayError(inputAge, "Age is Required !");
      valid = false;
    } else {
      success(inputAge);
    }
    if (bio === "") {
      displayError(inputText, "BIO is Required !");
      valid = false;
    } else {
      success(inputText);
    }

    if (select_Country.value === "") {
      displayError(select_Country_Error, "Please Select Country");
      valid = false;
    } else {
      success(select_Country);
      valid = true;
    }

    return valid;
  };

  // Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validationStep3()) {
      alert("Form submitted successfully ✅");
    }
  });

  showStep(currentStep);
});
