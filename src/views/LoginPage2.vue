<template>
  <div>
    <v-layout justify-center>
      <v-card
        height="auto"
        width="500"
        class="mx-auto mt-12"
        elevation="2"
        rounded="lg"
      >
        <v-tabs centered slider-color="#D9D71EFF" slider-size="3" v-model="tab">
          <v-tab>Login</v-tab>
          <v-tab>Sign Up</v-tab>
        </v-tabs>
        <v-tabs-items v-model="tab">
          <v-tab-item>
            <v-card flat>
              <v-card-title>
                <span class="subtitle-1">Login To Your Account</span>
              </v-card-title>
              <v-card-text>
                <v-form lazy-validation ref="form1">
                  <v-row dense align="center">
                    <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                      <v-text-field
                        label="Email ID"
                        v-model="emailId"
                        outlined
                        dense
                        append-icon="mdi-email"
                        :rules="[email_val.required, email_val.email]"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                      <v-text-field
                        label="Password"
                        v-model="passWord"
                        outlined
                        dense
                        :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                        :type="show1 ? 'text' : 'password'"
                        @click:append="show1 = !show1"
                        class="mt-n4"
                        :rules="[(v) => !!v || 'Required.']"
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-form>
              </v-card-text>
              <v-card-actions class="mt-n6">
                <v-btn
                  text
                  color="black"
                  class="mt-n12"
                  small
                  to="/ForgotPassword"
                  >Forgot Password</v-btn
                >
                <!-- <v-layout align-center> -->
                <v-btn
                  color="blue darken-3"
                  class="mt-2 ml-3 white--text"
                  :loading="loading"
                  
                  depressed
                  rounded
                  @click="loading = true"
                  >Login</v-btn
                >
              <!-- </v-layout> -->
              </v-card-actions>
            </v-card>
          </v-tab-item>
          <v-tab-item>
            <SignUp />
          </v-tab-item>
        </v-tabs-items>
      </v-card>
    </v-layout>
  </div>
</template>

<script>
import SignUp from "./SignUp.vue";
export default {
  data: () => ({
    tab: null,
    emailId: "",
    passWord: "",
    show1: false,
    loading: false,
    email_val: {
      email: (value) => {
        const pattern =
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return pattern.test(value) || "Invalid e-mail";
      },
      required: (v) => !!v || "Required.",
    },
  }),
  components: {
    SignUp,
  },
};
</script>

<style></style>
