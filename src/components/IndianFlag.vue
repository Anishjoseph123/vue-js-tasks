<template>
  <div>
    <v-card flat height="auto" width="444" class="mt-4 mx-auto">
      <v-card-text>
        <div class="flag">
          <div class="stripe saffron"></div>
          <div class="stripe white">
            <div class="chakra"></div>
          </div>
          <div class="stripe green"></div>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {};
</script>

<style>
.flag {
  width: 300px;
  height: 200px;
  position: relative;
}

.stripe {
  height: 33.33%;
  width: 100%;
}

.saffron {
  background-color: #ff9933;
}

.white {
  background-color: white;
  position: relative;
}

.green {
  background-color: #138808;
}

.chakra {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 70px;
  height: 70px;
  border: 2px solid #000080;
  border-radius: 50%;
  background-color: #000080;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  font-weight: bold;
  transform: translateX(10);
}
</style>
