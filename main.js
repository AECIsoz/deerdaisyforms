// set current date
const today = new Date();
console.log(today);

// set dates when tea is served
let teaDates = [
  ["Söndag", new Date("2026-12-20")],
  ["Tisdag", new Date("2026-12-29")],
  ["Onsdag", new Date("2026-12-30")],
  ["Lördag", new Date("2027-01-02")],
  ["Söndag", new Date("2027-01-03")],
  ["Tisdag", new Date("2027-01-05")],
  ["Onsdag", new Date("2027-01-06")],
  ["Torsdag", new Date("2027-01-07")],
  ["Fredag", new Date("2027-01-08")],
  ["Lördag", new Date("2027-01-09")],
  ["Söndag", new Date("2027-01-10")],
];
console.log(teaDates);
let breakfastDates = [
  ["Onsdag", new Date("2026-12-23")],
  ["Onsdag", new Date("2026-12-30")],
  ["Torsdag", new Date("2026-12-31")],
  ["Lördag", new Date("2027-01-02")],
  ["Söndag", new Date("2027-01-03")],
  ["Tisdag", new Date("2027-01-05")],
  ["Onsdag", new Date("2027-01-06")],
  ["Torsdag", new Date("2027-01-07")],
  ["Fredag", new Date("2027-01-08")],
  ["Lördag", new Date("2027-01-09")],
  ["Söndag", new Date("2027-01-10")],
];

if (
  window.location.href === "https://deerdaisyforms.netlify.app/afternoontea"
) {
  // push future dates to new array
  let datesToCome = [];

  for (let i = 0; i < teaDates.length; i++) {
    if (teaDates[i][1] > today) {
      datesToCome.push(teaDates[i]);
    }
  }

  let dateToFormat;
  let datesToPublish = [];

  for (let i = 0; i < datesToCome.length; i++) {
    dateToFormat = datesToCome[i][1];
    let correctFormat = dateToFormat.toLocaleDateString();
    datesToCome[i][1] = correctFormat;
  }

  let selectedDates = document.getElementById("datum");
  let option = document.createElement("option");

  for (let i = 0; i < datesToCome.length; i++) {
    let option = document.createElement("option");
    option.text = datesToCome[i][0] + " " + datesToCome[i][1];
    selectedDates.add(option);
  }
} else if (
  window.location.href === "https://deerdaisyforms.netlify.app/breakfast"
) {
  // push future dates to new array
  let datesToCome = [];

  for (let i = 0; i < breakfastDates.length; i++) {
    if (breakfastDates[i][1] > today) {
      datesToCome.push(breakfastDates[i]);
    }
  }

  let dateToFormat;
  let datesToPublish = [];

  for (let i = 0; i < datesToCome.length; i++) {
    dateToFormat = datesToCome[i][1];
    let correctFormat = dateToFormat.toLocaleDateString();
    datesToCome[i][1] = correctFormat;
  }

  let selectedDates = document.getElementById("datum");
  let option = document.createElement("option");

  for (let i = 0; i < datesToCome.length; i++) {
    let option = document.createElement("option");
    option.text = datesToCome[i][0] + " " + datesToCome[i][1];
    selectedDates.add(option);
  }
}
