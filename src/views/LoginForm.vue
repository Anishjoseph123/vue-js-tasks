<template>
  <div>
    <v-layout justify-center align-center>
      <v-card height="250" width="500" class="mt-12" elevation="0" outlined>
        <v-card-text>
          <v-form lazy-validation>
            <v-row dense>
              <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
                <v-text-field
                  dense
                  label="Email ID*"
                  v-model="emailId"
                  append-icon="mdi-email"
                  outlined
                  :rules="[rules.required, rules.email]"
                ></v-text-field>
              </v-col>
              <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
                <v-text-field
                  dense
                  :append-icon="show4 ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="[rules.required, rules.min]"
                  :type="show4 ? 'text' : 'password'"
                  label="Password*"
                  outlined
                  v-model="passWord"
                  
                  @click:append="show4 = !show4"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
    <v-card-actions>
        <v-layout justify-center>
        <v-btn color="success" @click="login_user()" depressed block rounded>Login</v-btn>
    </v-layout>
    </v-card-actions>
      </v-card>
    </v-layout>
  </div>
</template>

<script>
export default {
  data: () => ({
    emailId: "",
    passWord: "",
    show4: false,
    rules: {
      required: (value) => !!value || "Required.",
      min: (v) => v.length >= 8 || "Min 8 characters",
      email: (value) => {
        const pattern =
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return pattern.test(value) || "Invalid e-mail";
      },
    },
  }),
  methods:{
    login_user(){
        this.$router.push('/Home')
    }
  }
};
</script>

<style></style>
