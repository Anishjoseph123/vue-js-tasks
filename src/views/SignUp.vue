<template>
  <div>
    <v-snackbar
      top
      centered
      color="error"
      v-model="emptyFields"
      :timeout="2000"
    >
      Please fill all the Fields.
    </v-snackbar>
    <v-layout justify-center align-center class="mt-12">
      <v-card
        outlined
        height="auto"
        :width="this.$vuetify.breakpoint.xs ? 300 : 600"
      >
        <v-toolbar
          light
          color="#970747"
          flat
          dense
          class="font-weight-bold white--text"
          >Sign Up</v-toolbar
        >
        <v-progress-linear
          indeterminate
          v-if="progressBar"
          color="#970747"
          class="ma-0"
        ></v-progress-linear>
        <v-card-text>
          <v-form lazy-validation ref="form">
            <v-row dense align="center">
              <v-col cols="12" lg="6" md="12" sm="12" xl="12" xs="12">
                <v-text-field
                  label="First Name*"
                  v-model="firstName"
                  outlined
                  dense
                  :rules="[(v) => !!v || 'Required.']"
                ></v-text-field>
              </v-col>
              <v-col cols="12" lg="6" md="12" sm="12" xl="12" xs="12">
                <v-text-field
                  label="Last Name*"
                  v-model="lastName"
                  outlined
                  dense
                  :rules="[(v) => !!v || 'Required.']"
                ></v-text-field>
              </v-col>
              <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
                <v-text-field
                  label="Email ID*"
                  v-model="emailId"
                  outlined
                  dense
                  append-icon="mdi-email"
                  class="mt-n2"
                  :rules="[email_val.email, email_val.required]"
                ></v-text-field>
              </v-col>

              <v-row dense>
                <v-col cols="12" lg="2" md="2" sm="12" xl="2" xs="12">
                  <v-text-field
                    readonly
                    prefix="🇮🇳 +91"
                    class="mt-n2 ml-1"
                    outlined
                    dense
                  ></v-text-field>
                </v-col>
                <v-col cols="12" lg="10" md="10" sm="12" xl="10" xs="12">
                  <v-text-field
                    label="Phone Number*"
                    v-model="phoneNo"
                    outlined
                    dense
                    class="mt-n2 mr-1"
                    :rules="[
                      (v) => !!v || 'Required',
                      (v) =>
                        /^(?=[a-zA-Z0-9@._%+-]{0,30}$)[0-9 +-]{0,64}$/.test(
                          v
                        ) || 'Invalid',
                      (v) =>
                        (v && v.length < 11) ||
                        'Phone number must be of  10 digits',
                      (v) =>
                        (v && v.length > 8) ||
                        'Phone number must be of  10 digits',
                    ]"
                    @keypress="isNumber($event)"
                  ></v-text-field>
                </v-col>
              </v-row>

              <v-col
                cols="12"
                lg="12"
                md="2"
                sm="2"
                xl="2"
                xs="2"
                class="mt-n4"
              >
                <v-checkbox
                  v-model="check"
                  label="I Agree to the Terms and Conditions."
                  color="primary"
                  :rules="[(v) => !!v || 'You must agree to continue.']"
                
                ></v-checkbox>
              </v-col>
            </v-row>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                color="#970747"
                tile
                depressed
                :loading="loading"
                class="white--text"
                @click="form_validate()"
                >signup</v-btn
              >
              <v-spacer></v-spacer>
            </v-card-actions>
          </v-form>
        </v-card-text>
      </v-card>
    </v-layout>
    <v-card-text align="center">
      <p>
        Already have an account?
        <v-btn to="/" text color="#970747" small class="mt-n2" >Login</v-btn>
      </p>
    </v-card-text>
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      phoneNo: "",
      emailId: "",
      firstName: "",
      lastName: "",
      check: false,
      emptyFields: false,
      others: false,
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
    form_validate() {
      if (this.$refs.form.validate()) {
        this.loading = true;
        this.progressBar = true;
        setTimeout(() => this.$router.push("/"), 2000);
      }
    },
    isNumber(evt) {
      evt = evt ? evt : window.event;
      var charCode = evt.which ? evt.which : evt.keyCode;
      if (
        charCode > 31 &&
        (charCode < 48 || charCode > 57) &&
        charCode !== 46
      ) {
        evt.preventDefault();
      } else {
        return true;
      }
    },
  },
};
</script>

<style></style>
