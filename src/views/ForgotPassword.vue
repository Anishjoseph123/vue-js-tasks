<template>
  <div>
    <v-card outlined height="auto" width="600" class="mx-auto mt-12">
      <v-toolbar dark color="#970747" flat dense class="font-weight-bold">Forgot Password?Set New Password Here.</v-toolbar>
      <v-card-text>
        <v-form lazy-validation>
          <v-row dense align="center">
            <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
              <v-text-field
                label="New Password*"
                v-model="newPassword"
                outlined
                dense
                :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                :type="show1 ? 'text' : 'password'"
                @click:append="show1 = !show1"
              ></v-text-field>
            </v-col>
            <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
              <v-text-field
                label="Confirm New Password*"
                v-model="confirmNewPwd"
                outlined
                dense
                :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                :type="show1 ? 'text' : 'password'"
                @click:append="show1 = !show1"
                class="mt-n4"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-form> </v-card-text
      >
      <v-card-actions>
       <v-spacer></v-spacer>
        <v-btn color="#970746" depressed dark tile to="/" class="mt-n2">Go To Login</v-btn>
        <v-spacer></v-spacer>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    newPassword: "",
    confirmNewPwd: "",
    show1: false,
  }),
};
</script>

<style></style>
