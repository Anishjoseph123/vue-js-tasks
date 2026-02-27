<template>
  <div>
    <v-card flat height="auto" width="100%">
      <v-card outlined height="auto" max-width="400" class="mt-n2" rounded="md">
        <v-card-text>
          <v-row dense align="center" class="black--text pa-2">
            <v-col cols="12" lg="12" md="12" sm="12" xl="12" xs="12">
              <div>Campaign Name: August 2023 Allocation</div>
              <div>
                <span>Start Date: 2023-08-02</span>
                <span
                  style="
                    border-right: 1px solid grey;
                    height: auto;
                    width: 5%;
                    margin-left: 5px;
                  "
                ></span>
                <span class="ml-1">End Date: 2023-08-31</span>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-layout align-center justify-center>
            <v-btn block depressed color="error" class="text-capitalize" dark
              ><v-icon class="mr-1" small>mdi-phone-hangup</v-icon> End
              Session</v-btn
            >
          </v-layout>
        </v-card-actions>
      </v-card>
      <CallTabs />
    </v-card>
  </div>
</template>

<script>
import CallTabs from "./CardTabs/CallTabs.vue";
export default {
  components: {
    CallTabs,
  },
};
</script>

<style></style>
