<template>
  <div>
    <v-card flat height="auto" width="100%" class="mt-3">
      <v-card-text class="black--text pa-2">
        <div>Account Number:<span class="ml-1">123264664545</span></div>
        <div>
          Customer Name:<span class="ml-1"> Abdul Rahman Bin Salam Raheem</span>
        </div>
        <div>Credit Card Number:<span class="ml-1">12121xxxxx65454</span></div>
        <div>Product:</div>

        <v-layout align-end justify-end>
          <v-btn small fab color="success" depressed>
            <v-icon>mdi-phone</v-icon>
          </v-btn>
        </v-layout>
        <div class="mb-2 font-weight-bold"><u>Lead History:</u></div>
        <v-data-table
          class="tableClass elevation-3"
          :headers="headers"
          :items="items"
          :items-per-page="itemsPerPage"
          fixed-header
          :hide-default-footer="items.length == 0"
          height="auto"
          calculate-widths
          :disable-sort="$vuetify.breakpoint.xs"
        >
          <template v-slot:[`item.campaign`]="{ item }">
            <div class="text-sm primary--text">{{ item.campaign }}</div>
            <div class="caption font-weight-bold">Products: Credit card</div>
          </template>
          <template v-slot:[`item.calledBy`]="{ item }">
            <div class="caption text-uppercase blue--text">
              {{ item.calledBy }}
            </div>
            <div class="caption">
              <span class="font-weight-bold mr-1">Called On:</span
              >{{ item.calledOn }}
            </div>
          </template>
          <template v-slot:[`item.dispositionCode`]="{ item }">
            <div class="caption text-capitalize blue--text ml-2">
              {{ item.dispositionCode }}
            </div>
            <v-chip
              label
              dark
              color="warning"
              x-small
              class="text-xs font-weight-bold text-uppercase mt-n2"
              >{{ item.dispositionCategory }}</v-chip
            >
          </template>
          <template v-slot:[`item.action`]="{ item }">
            <v-btn color="green" @click="view(item)" icon>
              <v-icon small>mdi-eye</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    tab: null,
    itemsPerPage: 10,
    headers: [
      { text: "Campaign", value: "campaign" },
      { text: "Called By/On", value: "calledBy" },
      { text: "Disposition Code/Category", value: "dispositionCode" },
      { text: "Action", value: "action" },
    ],
    items: [
      {
        campaign: "August 2023: Allocation",
        calledBy: "Rafia Abdul",
        calledOn: "8/7/23 5:25:40 PM",
        dispositionCode: "Call back/SO",
        dispositionCategory: "Under tracing",
      },
      {
        campaign: "August 2023: Allocation",
        calledBy: "Rafia Abdul",
        calledOn: "8/7/23 5:25:40 PM",
        dispositionCode: "Call back/SO",
        dispositionCategory: "Under tracing",
      },
      {
        campaign: "August 2023: Allocation",
        calledBy: "Rafia Abdul",
        calledOn: "8/7/23 5:25:40 PM",
        dispositionCode: "Call back/SO",
        dispositionCategory: "Under tracing",
      },
      {
        campaign: "August 2023: Allocation",
        calledBy: "Rafia Abdul",
        calledOn: "8/7/23 5:25:40 PM",
        dispositionCode: "Call back/SO",
        dispositionCategory: "Under tracing",
      },
      {
        campaign: "August 2023: Allocation",
        calledBy: "Rafia Abdul",
        calledOn: "8/7/23 5:25:40 PM",
        dispositionCode: "Call back/SO",
        dispositionCategory: "Under tracing",
      },
      {
        campaign: "August 2023: Allocation",
        calledBy: "Rafia Abdul",
        dispositionCode: "Call back/SO",
        calledOn: "8/7/23 5:25:40 PM",
        dispositionCategory: "Third Party contact",
      },
    ],
  }),
};
</script>

<style scoped>
.tableClass .v-data-table__wrapper {
  border: 2px solid transparent;
  box-shadow: 1px 0px 1px 0px transparent;
  border-radius: 5px;
  width: 100%;
  padding: 2px;
}
.tableClass >>> .v-data-table-header {
  text-align: justify;
  padding: 10px;
  background: #000 !important;
}
.tableClass .v-data-table-row:nth-child(even) {
  background-color: #f5f5f5;
}
.tableClass .v-data-table-cell {
  padding: 10px;
  border-bottom: 1px solid #ccc;
}
</style>
