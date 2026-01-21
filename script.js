const seating = document.getElementById("seating");
const selectedSeatsEl = document.getElementById("selectedSeats");
const totalEl = document.getElementById("total");
const buyBtn = document.getElementById("buyBtn");

const ROWS = ["A","B","C","D","E","F","G","H"];
const COLS = 6;
const PRICE = 1200;

const occupied = ["A3", "B5", "C2", "D4", "E3", "G4", "H5"];
let selectedSeats = [];

function createBlock() {
  const block = document.createElement("div");
  block.classList.add("block");

  ROWS.forEach(row => {
    for (let col = 1; col <= COLS; col++) {
      const seat = document.createElement("div");
      const seatId = `${row}${col}`;

      seat.classList.add("seat", "available");

      if (occupied.includes(seatId)) {
        seat.classList.add("occupied");
        seat.classList.remove("available");
      }

      seat.dataset.seat = seatId;
      seat.addEventListener("click", () => toggleSeat(seat));
      block.appendChild(seat);
    }
  });

  return block;
}

function toggleSeat(seat) {
  if (seat.classList.contains("occupied")) return;

  const seatId = seat.dataset.seat;
  seat.classList.toggle("selected");

  if (selectedSeats.includes(seatId)) {
    selectedSeats = selectedSeats.filter(s => s !== seatId);
  } else {
    selectedSeats.push(seatId);
  }

  updateSummary();
}

function updateSummary() {
  selectedSeatsEl.textContent =
    selectedSeats.length ? selectedSeats.join(", ") : "Ninguno";

  totalEl.textContent = selectedSeats.length * PRICE;

  if (selectedSeats.length > 0) {
    buyBtn.disabled = false;
    buyBtn.classList.add("enabled");
  } else {
    buyBtn.disabled = true;
    buyBtn.classList.remove("enabled");
  }
}

buyBtn.addEventListener("click", () => {
  alert(
    `Compra realizada\n\nAsientos: ${selectedSeats.join(", ")}\nTotal: $${selectedSeats.length * PRICE}`
  );
});

seating.appendChild(createBlock());
seating.appendChild(createBlock());
