<template>
  <div>
    <table border>
      <tr>
        <th v-for="(header, index) in headers" :key="index">
          {{ header }}
        </th>
      </tr>
      <tr>
        <td>
          <select v-model="selectedCountry">
            <option value="">All Countries</option>
            <option
              v-for="country in countryOptions"
              :value="country"
              :key="country"
            >
              {{ country }}
            </option>
          </select>
        </td>
        <td></td>
        <td></td>
      </tr>
      <tr v-for="(row, rowIndex) in filteredData" :key="rowIndex">
        <td>{{ row.name }}</td>
        <td>{{ row.age }}</td>
        <td>{{ row.country }}</td>
      </tr>
    </table>
    <v-card flat>
      <v-card-text>
        <v-row dense align="center" justify="center">
          <v-col cols="6" lg="3" md="3" sm="3" xs="3" xl="3">
            <v-select
              :items="categories"
              dense
              outlined
              label="Select a Category*"
              v-model="selectedCategory"
              :rules="[(v) => !!v || 'Select a Category.']"
            ></v-select>
          </v-col>
        </v-row>
        <v-data-table
          :headers="tableHeaders"
          :items="formattedSubcategories"
          fixed-header
          dense
          v-if="selectedCategory"
          :hide-default-footer="formattedSubcategories.length == 0"
          class="elevation-1"
        >
          <template v-slot:[`item.sub_cat`]="{ item }">
            <span class="subtitle-2">{{ item }}</span>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedCategory: null,

      headers: ["SL NO.", "Name", "Age", "Country"],
      categories: ["Sports", "Science", "News"],
      subcategories: {
        Sports: ["Cricket", "Football", "Hockey"],
        Science: ["Physics", "Chemistry", "Biology"],
        News: ["TV9 Kannada", "Public TV", "News18 Kannada"],
      },
      tableHeaders: [{ text: "Sub Category", value: "sub_cat" }],
      headers1: [
        { text: "SL NO.", value: "sl_no" },
        { text: "Name", value: "name" },
        { text: "Age", value: "age" },
        { text: "Country", value: "country" },
      ],
      data: [
        { sl_no: 1, name: "John", age: 30, country: "USA" },
        { sl_no: 2, name: "Jane", age: 25, country: "Canada" },
        { sl_no: 3, name: "Alice", age: 28, country: "Australia" },
      ],
      selectedCountry: "",
    };
  },
  computed: {
    countryOptions() {
      const uniqueCountries = [
        ...new Set(this.data.map((item) => item.country)),
      ];
      return uniqueCountries;
    },
    filteredData() {
      if (this.selectedCountry) {
        return this.data.filter(
          (item) => item.country === this.selectedCountry
        );
      }
      return this.data;
    },
    formattedSubcategories() {
      if (this.selectedCategory) {
        console.log("Selected Category:", this.selectedCategory);
        return this.subcategories[this.selectedCategory];
      } else {
        return [];
      }
    },
  },
};
</script>
<style>
table {
  border-collapse: collapse;
}
</style>
