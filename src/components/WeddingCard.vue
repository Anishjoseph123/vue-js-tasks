<template>
  <div>
    <v-card flat height="auto" width="100%">
      <v-card
        outlined
        height="auto"
        max-width="444"
        tile
        class="card mx-auto mt-4"
      >
        <v-card-text>
          <div class="heart">&hearts;</div>
          <div class="names">John & Angel</div>
          <div class="date">August 30,2023</div>
          <div class="message">
            You are cordially invited for the occasion of our Wedding.
          </div>
        </v-card-text>
      </v-card>
    </v-card>
  </div>
</template>

<script>
export default {};
</script>

<style>
.card {
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 300px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.heart {
  position: absolute;
  font-size: 25px;
  font-weight: bold;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  color: red;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.names {
  font-size: 24px;
  margin: 10px 0;
  font-weight: bold;
  color: gold;
}

.date {
  font-size: 18px;
  color: #666;
}

.message {
  margin-top: 20px;
  font-size: 16px;
}
</style>
