<!-- focus through each text field in a grid view using left, right, up and down arrow keys. -->
<template>
  <v-container>
    <div @keydown="changeFocusInput">
      <v-card flat class="mt-12 mx-auto">
        <v-row>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="1"
              ref="input-1"
              outlined
              dense
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="2"
              ref="input-2"
              outlined
              dense
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="3"
              ref="input-3"
              outlined
              dense
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="4"
              ref="input-4"
              outlined
              dense
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="5"
              ref="input-5"
              outlined
              dense
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="6"
              ref="input-6"
              outlined
              dense
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="7"
              ref="input-7"
              outlined
              dense
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="8"
              ref="input-8"
              outlined
              dense
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
            <v-text-field
              class="move"
              label="Type Here.."
              id="9"
              ref="input-9"
              outlined
              dense
            ></v-text-field>
          </v-col>
        </v-row>
        <!-- <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col>
        <v-col cols="12" lg="4" md="4" sm="12" xl="4" xs="12">
          <v-text-field
            class="move"
            label="Type Here.."
            id="7"
            ref="input-7"
            outlined
            dense
          ></v-text-field>
        </v-col> -->
      <!-- <v-card-actions>

      <v-btn
       fixed
        fab
        bottom
        right
        color="success"
        @click="go_bottom"
        v-if="!visible"
        v-show="!visible"
        v-scroll="onScroll"
      >
        <v-icon>mdi-chevron-down</v-icon>
      </v-btn>
      <v-btn
        fab
        fixed
        bottom
        right
        color="primary"
        @click="go_top"
        v-else
        v-show="visible"
        v-scroll="onScroll"
      >
        <v-icon>mdi-chevron-up</v-icon>
      </v-btn>
    </v-card-actions> -->
    </v-card>
    </div>
  </v-container>
</template>
<script>
export default {
  data: () => ({
    currentItem: 1,
    // visible: false,
  }),
  watch: {
    currentItem: {
      handler(value, oldValue) {
        if (value !== oldValue) {
          this.focusInput(value);
        }
      },
      immediate: true,
    },
  },
  methods: {
    getInput(id) {
      const input = this.$refs[`input-${id}`];
      return input;
    },
    changeFocusInput(event) {
      const key_code = {
        left: 37,
        up: 38,
        right: 39,
        down: 40,
      };

      let nextItem = this.currentItem;
      if (event.keyCode === key_code.up) {
        nextItem -= 3;
      } else if (event.keyCode === key_code.down) {
        nextItem += 3;
      } else if (event.keyCode === key_code.left) {
        nextItem -= 1;
      } else if (event.keyCode === key_code.right) {
        nextItem += 1;
      }

      if (this.getInput(nextItem)) {
        this.currentItem = nextItem;
      }
    },
    focusInput(id) {
      const input = this.getInput(id);
      if (input) {
        input.focus();
      }
    },
    // go_top() {
    //   window.scrollTo({
    //     top: 0,
    //     left: 0,
    //     behavior: "smooth",
    //   });
    // },
    // go_bottom() {
    //   window.scrollTo({
    //     top: document.body.scrollHeight,
    //     behavior: "smooth",
    //   });
    // },
    // onScroll() {
    //   this.visible = window.scrollY > 50;
    // },
  },
};
</script>
