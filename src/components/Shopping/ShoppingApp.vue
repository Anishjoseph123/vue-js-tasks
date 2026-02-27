<template>
  <div>
    <v-card flat height="auto" width="100%" color="#efefef">
      <v-app-bar dense color="blue darken-4">
        <v-app-bar-nav-icon color="#fff"></v-app-bar-nav-icon>
        <v-toolbar-title class="white--text font-weight-bold"
          >Shopzyy</v-toolbar-title
        >
        <v-spacer></v-spacer>
        <v-toolbar-items>
          <v-btn depressed icon color="primary" fab
            ><v-icon color="#fff">mdi-cart</v-icon>
            <v-badge content="0" color="warning" overlap class="mb-8"></v-badge>
          </v-btn>
          <v-btn depressed icon color="primary" fab
            ><v-icon color="#fff">mdi-account</v-icon></v-btn
          >
        </v-toolbar-items>
      </v-app-bar>
      <v-card-text class="products pa-2">
        <v-card
          outlined
          rounded="lg"
          elevation="0"
          height="250"
          max-width="300"
          v-for="items in productList"
          :key="items.id"
          class="itemCard"
          @mouseenter="isFlipped = true"
          @mouseleave="isFlipped = false"
        >
          <div class="flip-card-inner">
            <div class="flip-card-front">
              <v-img
                :src="items.image"
                alt="img"
                contain
                height="150"
                width="150"
              ></v-img>
              <div class="caption font-weight-bold black--text">
                {{ items.title }}
              </div>
              <div class="caption black--text text-capitalize">
                Category: {{ items.category }}
              </div>
              <div class="black--text subtitle-2">$ {{ items.price }}</div>
              <div>
                Ratings:<v-rating
                  :value="items.rating.rate"
                  background-color="purple"
                  color="yellow"
                  half-increments
                  small
                ></v-rating>
              </div>
            </div>
            <div class="flip-card-back">
              <v-layout align-center justify-center class="mt-8">
                <v-btn color="warning" depressed
                  ><v-icon small color="#fff">mdi-cart-plus</v-icon> Add to
                  Cart</v-btn
                >
              </v-layout>
            </div>
          </div>
        </v-card>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    title: "",
    productList: [],
  }),
  mounted() {
    this.getProducts();
  },
  methods: {
    async getProducts() {
      await fetch("https://fakestoreapi.com/products")
        .then((data) => data.json())
        .then((res) => {
          // console.log("Products:", res);
          this.productList = res;
          console.log("Products:", this.productList);
        })
        .catch((err) => console.log(err));
    },
  },
};
</script>

<style>
.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  /* opacity: 0; */
}

.itemCard:hover .flip-card-inner {
  transform: rotateY(180deg);
}

.itemCard {
  perspective: 1000px;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s ease;
  transform-style: preserve-3d;
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
}

.flip-card-back {
  background: #474747;
  transform: rotateY(180deg);
}

/* .itemCard {
  transition: transform 0.3s ease-in-out;
}
.itemCard:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 8px black;
} */
</style>
