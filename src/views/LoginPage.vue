<template>
   <div>
    <v-snackbar
      color="error"
      :timeout="2000"
      centered
      top
      rounded="sm"
      v-model="emptyFeilds"
      >Please fill the fields.</v-snackbar
    >
    <v-layout justify-center align-center>
      <v-card
        :width="this.$vuetify.breakpoint.xs ? 350 : 500"
        class="mt-12"
        outlined
      >
        <v-window v-model="step" touchless>
          <v-window-item :value="1">
            <v-toolbar dark color="#970747" flat dense class="font-weight-bold"
              >Login To Your Account</v-toolbar
            >
            <v-progress-linear
              indeterminate
              v-if="progressBar"
              color="#970747"
              class="ma-0"
            ></v-progress-linear>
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
                color="#970747"
                class="mt-n12"
                small
                to="/ForgotPassword"
                >Forgot Password</v-btn
              >

              <v-spacer></v-spacer>

              <v-btn
                depressed
                color="#970747"
                class="mt-4 white--text"
                :loading="loading1"
                large
                tile
                @click="form_validation()"
                >Login</v-btn
              >
            </v-card-actions>

            <v-card-text>
              <span
                >Don't Have An Account?
                <v-btn color="#970747" text small to="/SignUp" class="mt-n1"
                  >signup</v-btn
                >
              </span>
            </v-card-text>
          </v-window-item>

          <v-window-item :value="2">
            <v-toolbar dark color="#970747" flat dense class="font-weight-bold">
              Set New Password.
            </v-toolbar>
            <v-card-text>
              <v-form lazy-validation>
                <v-row dense align="center">
                  <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                    <v-text-field
                      label="Password"
                      v-model="newPwd"
                      :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                      :type="show1 ? 'text' : 'password'"
                      @click:append="show1 = !show1"
                      outlined
                      dense
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                    <v-text-field
                      label="Confirm Password"
                      v-model="confirmNewPwd"
                      :append-icon="show2 ? 'mdi-eye' : 'mdi-eye-off'"
                      :type="show2 ? 'text' : 'password'"
                      @click:append="show2 = !show2"
                      outlined
                      dense
                      class="mt-n4"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-form>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                depressed
                tile
                color="#970747"
                class="mb-2 white--text"
                @click="step--"
                >Go To Login</v-btn
              >
            </v-card-actions>
          </v-window-item>
        </v-window>
      </v-card>
    </v-layout>
  </div>
</template>

<script>
export default {
  data() {
    return {
      step: 1,
      emailId: "",
      passWord: "",
      show1: false,
      show2: false,
      newPwd: "",
      confirmNewPwd: "",
      emptyFeilds: false,
      loading1: false,
      progressBar: false,
      email_val: {
        email: (value) => {
          const pattern =
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
          return pattern.test(value) || "Invalid e-mail";
        },
        required: (v) => !!v || "Required.",
      },
    };
  },
  computed: {
    width() {
      return this.$vuetify.breakpoint.xsOnly;
    },
  },
  methods: {
    form_validation() {
      if (this.$refs.form1.validate()) {
        this.loading1 = true;
        this.step++;
      } else {
        this.loading1 = true;
        this.progressBar=true;
        this.emptyFeilds = true;
      }
    },
  },
};
</script>

<style></style>
