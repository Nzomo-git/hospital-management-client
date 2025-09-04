// Navigation switching
const sections = document.querySelectorAll("section");
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    sections.forEach(sec => sec.classList.remove("active"));
    const targetId = link.id.replace("nav-", "");
    document.getElementById(targetId).classList.add("active");
  });
});

// Patients
const patientForm = document.getElementById("patientForm");
const patientList = document.getElementById("patientList");

patientForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("patientName").value;
  const age = document.getElementById("patientAge").value;

  const li = document.createElement("li");
  li.textContent = `${name} (Age: ${age})`;
  patientList.appendChild(li);

  patientForm.reset();
});

// Appointments
const appointmentForm = document.getElementById("appointmentForm");
const appointmentList = document.getElementById("appointmentList");

appointmentForm.addEventListener("submit", e => {
  e.preventDefault();
  const patient = document.getElementById("appointmentPatient").value;
  const date = document.getElementById("appointmentDate").value;

  const li = document.createElement("li");
  li.textContent = `Appointment for ${patient} on ${date}`;
  appointmentList.appendChild(li);

  appointmentForm.reset();
});
