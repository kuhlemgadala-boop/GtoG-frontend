const form = document.getElementById("bookingForm");
const list = document.getElementById("bookingsList");
const backendURL = "https://gtog-backend.onrender.com"; // change when published

// Submit booking
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  
  try {
    const res = await fetch(`${backendURL}/bookings/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    console.log(result);
    alert("Booking created!");
    form.reset();
    loadBookings();
  } catch (err) {
    console.error(err);
    alert("Failed to create booking");
  }
});

// Load all bookings
async function loadBookings() {
  try {
    const res = await fetch(`${backendURL}/bookings`);
    const bookings = await res.json();
    list.innerHTML = "";
    bookings.forEach(b => {
      const li = document.createElement("li");
      li.textContent = `${b.clientName} - ${b.serviceType} - ${b.dateTime} - ${b.address}`;
      list.appendChild(li);
    });
  } catch (err) {
    console.error(err);
  }
}

loadBookings();
