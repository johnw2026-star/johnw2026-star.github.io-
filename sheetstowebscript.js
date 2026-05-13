<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Live Responses</title>
  <link rel="stylesheet" href="style.css">
  
</head>

<body>

<header>
  <h1><img src="https://resources.finalsite.net/images/f_auto,q_auto,t_image_size_2/v1730844406/maret/ajmafndlhsktv0krsytx/MFrog_3color.jpg" alt="Maret School Logo" width="100" height="100">Maret School</h1>
</header>

<div class="page">

  <div class="calendar">
    <header>
          <h2 class="update-label">Schedule</h2>
    </header>
    <table id="weekdays-table" border="1" cellspacing="0" cellpadding="5">
      <script>
      fetch("https://script.google.com/macros/s/AKfycbxh0KcE5Czf8d5HxHTtIIl26RxqtkYckmpF1xDp-UdD9Fi78smcvGq5NzbNjetCQ-YV/exec")
      .then(res => res.json())
      .then(data => {
        for (let i = 1; i <= 5; i++) {
          document.getElementById("day" + i).innerText = data["day" + i];
          document.getElementById("day" + i + "_event").innerText = data["day" + i + "_event"];
        }
      });
      //Done
    </script>
    <tr>
      <th id="day1">Loading</th>
      <td id="day1_event"></td>
    </tr>
    <tr>
      <th id="day2"></th>
      <td id="day2_event"></td>
    </tr>
    <tr>
      <th id="day3"></th>
      <td id="day3_event"></td>
    </tr>
    <tr>
      <th id="day4"></th>
      <td id="day4_event"></td>
    </tr>
    <tr>
      <th id="day5"></th>
      <td id="day5_event"></td>
    </tr>
    </table>
  </div>

  <div class="announcements">
    <h2 class="update-label">Alerts:</h2>

    <div class="container">
      <div id="live-content" class="card">
        Loading...
      </div>
    </div>

    <script src="updatingpages.js"></script>
  </div>

</div>

<script>
fetch("https://script.google.com/macros/s/AKfycbwwGNr3THY9SSje6M27wTwQ4_uvYrymmEVy6uoETf4v0J84nA02fXavDNpKSRjp680Z/exec")
  .then(res => res.json())
  .then(data => {
    document.getElementById("monday").innerText = data.monday;
    document.getElementById("tuesday").innerText = data.tuesday;
    document.getElementById("wednesday").innerText = data.wednesday;
    document.getElementById("thursday").innerText = data.thursday;
    document.getElementById("friday").innerText = data.friday;
  })
</script>
</body>
</html>