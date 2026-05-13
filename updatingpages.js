
// Starts everything by loading the sheet data
// Makes sure that my CSV is public and published to web (so the code can pull information from the google sheets)
const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vROL6XhZQUIFvjFi3yeIQnek1ZaqikOFkqXjdf6yaR6Ne8zCuYgf-P4aF0l8aSsrTdvk-OeaKZWIIGQ/pub?output=csv";

const container = document.getElementById("live-content");

let rows = [];
let index = 0;

// Checks if date is today
function isToday(dateString) {
  const rowDate = new Date(dateString);
  const today = new Date();

  return (
    rowDate.getFullYear() === today.getFullYear() &&
    rowDate.getMonth() === today.getMonth() &&
    rowDate.getDate() === today.getDate()
  );
}
function isChecked(){

}

// Load data from Google Sheet
async function loadSheet() {
  const res = await fetch(SHEET_URL);
  const text = await res.text();

  let allRows = text
    .trim()
    .split("\n")
    .map(r => r.split(","));

  // Remove the header row and first 2 columns (Keeps only needed data: When is the Update and What is the Update - the answers in the google form)
rows = rows
  .slice(1)
  .filter(row => {
    const isChecked = String(row[3])
      .trim()
      .replace(/"/g, "")
      .toUpperCase() === "TRUE";
    const rowDate = new Date(row[0]);
    const today = new Date();
    const isToday =
      rowDate.getFullYear() === today.getFullYear() &&
      rowDate.getMonth() === today.getMonth() &&
      rowDate.getDate() === today.getDate();
    return isChecked && isToday;
  })
  .map(row => row.slice(2));

// Cycle through rows
function startCycle() {
  setInterval(() => {

    container.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.style.transition = "all 0.6s ease";
    wrapper.style.transform = "translateY(-20px)";
    wrapper.style.opacity = "0";

    // If no data today
    if (rows.length === 0) {
      const empty = document.createElement("div");
      empty.style.fontSize = "1.5rem";
      empty.innerText = "No updates";
      container.appendChild(empty);
      return;
    }

    // show 3 rows at a time
    for (let i = 0; i < 3; i++) {
      const row = rows[(index + i) % rows.length];

      const div = document.createElement("div");
      div.style.margin = "20px 0";
      div.style.fontSize = "1.5rem";
      div.style.borderBottom = "1px solid rgba(255,255,255,0.2)";
      div.style.paddingBottom = "10px";

      div.innerHTML = row.join("<br>");
      wrapper.appendChild(div);
    }

    container.appendChild(wrapper);

    requestAnimationFrame(() => {
      wrapper.style.transform = "translateY(0)";
      wrapper.style.opacity = "1";
    });

    index = (index + 1) % rows.length;

  }, 5000);
}

loadSheet();