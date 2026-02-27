<template>
  <div>
    <v-card
      flat
      height="500"
      width="100%
    "
      class="overflow-auto"
    >
      <v-card
        outlined
        rounded="lg"
        height="auto"
        max-width="350"
        class="mx-auto mt-2 mb-2 pa-2"
        v-for="item in upComingItems"
        :key="item.customerName"
      >
        <div class="font-weight-bold">
          Account Number: <span class="caption">{{ item.accountNumber }} </span>
        </div>
        <div class="font-weight-bold">
          Customer Name:
          <span class="text-uppercase caption">{{ item.customerName }}</span>
        </div>
        <div class="font-weight-bold">
          Credit Card Number:
          <span class="caption">{{ item.creditCardNum }}</span>
        </div>
      </v-card>
    </v-card>
  </div>
</template>

<script>
export default {
  data: () => ({
    upComingItems: [
      {
        accountNumber: "1234544546",
        customerName: "Mr. Vishnu Punnath",
        creditCardNum: "123345xxxx78",
      },
      {
        accountNumber: "1234544544",
        customerName: "Mr. Abdul Punnath",
        creditCardNum: "123345xxxx71",
      },
      {
        accountNumber: "1234544545",
        customerName: "Mr. John Punnath",
        creditCardNum: "123345xxxx70",
      },
      {
        accountNumber: "1234544545",
        customerName: "Mrs. Radha Punnath",
        creditCardNum: "123345xxxx70",
      },
      {
        accountNumber: "1234544545",
        customerName: "Mrs. Tejaswini Punnath",
        creditCardNum: "123345xxxx70",
      },
      {
        accountNumber: "1234544545",
        customerName: "Mrs. Diana Punnath",
        creditCardNum: "123345xxxx70",
      },
      {
        accountNumber: "1234544545",
        customerName: "Mrs. Prasad Punnath",
        creditCardNum: "123345xxxx70",
      },
    ],
  }),
};
</script>

<style></style>
