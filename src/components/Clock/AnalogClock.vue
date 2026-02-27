<template>
  <div>
    <!-- <v-card height="auto" max-width="400" flat class="mx-auto mt-1">
      <v-card-text>
        <div class="clock">
          <div class="hour-hand" id="hourHand"></div>
          <div class="minute-hand" id="minuteHand"></div>
          <div class="seconds-hand" id="secondHand"></div>
          <div class="center"></div>
        </div>
      </v-card-text>
    </v-card> -->
    <!-- <div id="sizeOfAnalog">
      <div id="hour_clock"></div>
      <div id="minute_clock"></div>
      <div id="second_clock"></div>
    </div> -->

    <div class="clock">
      <div>
        <div class="info date"></div>
        <div class="info day"></div>
      </div>
      <div class="dot"></div>
      <div>
        <div class="hour-hand"></div>
        <div class="minute-hand"></div>
        <div class="second-hand"></div>
      </div>
      <div>
        <span class="h3">3</span>
        <span class="h6">6</span>
        <span class="h9">9</span>
        <span class="h12">12</span>
      </div>
      <div class="diallines"></div>
    </div>
    <!-- <canvas id="canvas" height="400" width="400"></canvas> -->
  </div>
</template>

<script>
export default {
  data: () => ({
    weekday: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
  }),
  mounted() {
    setInterval(() => {
      //   this.updateClock();
      //   this.getCanvas()
      //   this.getClock();
      this.getAnalogClock();
    }, 1000);
  },
  methods: {
    getAnalogClock() {
      //   var dialLines = document.getElementsByClassName("diallines");
      var clockEl = document.getElementsByClassName("clock")[0];

      for (var i = 1; i < 60; i++) {
        clockEl.innerHTML += `<div class='diallines'></div>`;
        // dialLines[i].style.transform = "rotate(" + 6 * i + "deg)";
      }
      var d = new Date();
      var h = d.getHours();
      var m = d.getMinutes();
      var s = d.getSeconds();
      var date = d.getDate();
      var month = d.getMonth() + 1;
      var year = d.getFullYear();

      var hDeg = h * 30 + m * (360 / 720);
      var mDeg = m * 6 + s * (360 / 3600);
      var sDeg = s * 6;

      var hEl = document.querySelector(".hour-hand"),
        mEl = document.querySelector(".minute-hand"),
        sEl = document.querySelector(".second-hand"),
        dateEl = document.querySelector(".date"),
        dayEl = document.querySelector(".day");

      var day = this.weekday[d.getDay()];

      if (month <= 9) {
        month = "0" + month;
      }
      if (date <= 9) {
        date = "0" + date;
      }

      hEl.style.transform = "rotate(" + hDeg + "deg)";
      mEl.style.transform = "rotate(" + mDeg + "deg)";
      sEl.style.transform = "rotate(" + sDeg + "deg)";
      dateEl.innerHTML = date + "/" + month + "/" + year;
      dayEl.innerHTML = day;
    },
    getClock() {
      var hour = document.getElementById("hour_clock");
      var minute = document.getElementById("minute_clock");
      var seconds = document.getElementById("second_clock");
      var date_now = new Date();
      var hr = date_now.getHours();
      var min = date_now.getMinutes();
      var sec = date_now.getSeconds();

      var calc_hr = hr * 30 + min / 2;
      var calc_min = min * 6;
      var calc_sec = sec * 6;

      hour.style.transform = "rotate(" + calc_hr + "deg)";
      minute.style.transform = "rotate(" + calc_min + "deg)";
      seconds.style.transform = "rotate(" + calc_sec + "deg)";
    },
    updateClock() {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      const hourHand = document.getElementById("hourHand");
      const minuteHand = document.getElementById("minuteHand");
      const secondHand = document.getElementById("secondHand");
      const hourDegrees = (hours % 12) * 30 + minutes * 0.5;
      const minuteDegrees = minutes * 6 + seconds * 0.1;
      const secondDegrees = seconds * 6;
      hourHand.style.transform = `rotate(${hourDegrees}deg)`;
      minuteHand.style.transform = `rotate(${minuteDegrees}deg)`;
      secondHand.style.transform = `rotate(${secondDegrees}deg)`;
      // console.log(`Time is:${hours}:${minutes}:${seconds}`);
    },
  },
};
</script>

<style>
/* .clock {
  width: 200px;
  height: 250px;
  position: relative;
  border: 8px solid #474747;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  background-color: #f4f4f4;
}

.hour-hand,
.minute-hand,
.seconds-hand {
  position: absolute;
  transform-origin: center bottom;
  margin: 0 auto;
}

.hour-hand {
  width: 6px;
  height: 60px;
  background-color: #333;
}

.minute-hand {
  width: 4px;
  height: 80px;
  background-color: #666;
}

.seconds-hand {
  width: 2px;
  height: 90px;
  background-color: #ff0000;
}

.center-circle {
  width: 12px;
  height: 12px;
  background-color: #333;
  border-radius: 50%;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
#sizeOfAnalog {
  position: relative;
  background: url("https://www.tutorialspoint.com/assets/questions/tmp/clock.png")
    no-repeat white;
  background-size: 50%;
  border-radius: 50%;
  top: 15px;
  margin: 0 auto;
  height: 40vh;
  width: 40vh;
}
#hour_clock {
  position: absolute;
  background: black;
  border-radius: 10px;
  transform-origin: bottom;
  height: 25%;
  top: 25%;
  left: 48.85%;
  opacity: 0.8;
  width: 2%;
}
#minute_clock {
  position: absolute;
  background: black;
  border-radius: 10px;
  transform-origin: bottom;
  left: 48.9%;
  opacity: 0.8;
  width: 1.6%;
  height: 32%;
  top: 18%;
}
#second_clock {
  position: absolute;
  background: red;
  border-radius: 10px;
  transform-origin: bottom;
  width: 1%;
  height: 36%;
  top: 14%;
  left: 50%;
  opacity: 0.8;
} */
.clock {
  background: #ececec;
  width: 300px;
  height: 300px;
  margin: 2% auto 0;
  border-radius: 50%;
  border: 14px solid #333;
  position: relative;
  box-shadow: 0 2vw 4vw -1vw rgba(0, 0, 0, 0.8);
}

.dot {
  width: 14px;
  height: 15px;
  border-radius: 50%;
  background: #111;
  top: 142px;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  position: relative;
  z-index: 10;
  box-shadow: 0 2px 4px -1px black;
}

.hour-hand {
  position: absolute;
  z-index: 5;
  width: 4px;
  height: 65px;
  background: #333;
  top: 79px;
  transform-origin: 50% 72px;
  left: 50%;
  margin-left: -2px;
  border-top-left-radius: 50%;
  border-top-right-radius: 50%;
}

.minute-hand {
  position: absolute;
  z-index: 6;
  width: 4px;
  height: 100px;
  background: #000;
  top: 46px;
  left: 50%;
  margin-left: -2px;
  border-top-left-radius: 50%;
  border-top-right-radius: 50%;
  transform-origin: 50% 105px;
}

.second-hand {
  position: absolute;
  z-index: 7;
  width: 2px;
  height: 120px;
  background: crimson;
  top: 26px;
  left: 50%;
  margin-left: -1px;
  border-top-left-radius: 50%;
  border-top-right-radius: 50%;
  transform-origin: 50% 125px;
}

span {
  display: inline-block;
  position: absolute;
  color: #000;
  font-size: 22px;
  font-weight: 500;
  z-index: 4;
}

.h12 {
  top: 10px;
  left: 50%;
  margin-left: -9px;
}
.h3 {
  top: 130px;
  right: 20px;
}
.h6 {
  bottom: 10px;
  left: 50%;
  margin-left: -5px;
}
.h9 {
  left: 20px;
  top: 130px;
}

/* .diallines {
  position: absolute;
  z-index: 2;
  width: 2px;
  height: 15px;
  background: #666;
  left: 50%;
  margin-left: -1px;
  transform-origin: 50% 150px;
}
.diallines:nth-of-type(5n) {
  position: absolute;
  z-index: 2;
  width: 4px;
  height: 25px;
  background: #666;
  left: 50%;
  margin-left: -1px;
  transform-origin: 50% 150px;
} */

.info {
  position: absolute;
  width: 120px;
  height: 20px;
  border-radius: 7px;
  text-align: center;
  line-height: 20px;
  color: #000;
  font-size: 11px;
  top: 200px;
  left: 50%;
  margin-left: -60px;
  font-weight: 700;
  z-index: 3;
  letter-spacing: 3px;
  margin-left: -60px;
  left: 50%;
}
.date {
  top: 80px;
}
.day {
  top: 200px;
}
</style>
