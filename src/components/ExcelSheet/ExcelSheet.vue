<template>
  <div>
    <v-snackbar
      v-model="snackComp"
      color="success"
      top
      centered
      timeout="2000"
      class="text-center"
      >Excel File downloaded Successfully.</v-snackbar
    >

    <v-card flat height="auto" elevation="0" width="100%">
      <v-toolbar dense color="white" elevation="0">
        <v-toolbar-title class="text-uppercase subtitle-2"
          >Excel Data</v-toolbar-title
        >
        <v-spacer></v-spacer>
        <v-tooltip bottom color="#444">
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              color="green darken-4"
              small
              v-on="on"
              v-bind="attrs"
              depressed
              dark
              class="mt-2"
              @click="downloadExcel"
            >
              <v-icon small dark class="mr-1">mdi-microsoft-excel</v-icon>
              Download Excel</v-btn
            ></template
          >
          <span>Download Excel</span>
        </v-tooltip>
        <v-tooltip bottom color="#444">
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              v-on="on"
              v-bind="attrs"
              link
              small
              class="mt-2 ml-2 navigatorBtn"
              depressed
              dark
              href="/userslist"
            >
              <v-icon small class="mr-1">mdi-account-multiple</v-icon> Get users
            </v-btn>
          </template>
          <span>Go to Users Page.</span>
        </v-tooltip>
      </v-toolbar>
      <v-data-table
        class="pa-2"
        :headers="tableHeaders"
        :items="filteredCategories"
        dense
        :single-expand="singleExpand"
        show-expand
        :disable-sort="true"
        :expanded.sync="expanded"
        :fixed-header="true"
        item-key="name"
      >
        <template v-slot:expanded-item="{ headers, item }">
          <div>Headers: {{ headers.length }}</div>
          <div>Sub categories: {{ item.subcategories.length }}</div>
          <div>
            {{ item.subcategories.toString() }}
          </div>
        </template>
        <!-- <template v-slot:[`item.subcategories`]="{ item }">
          {{ item.subcategories.join(", ") }}
        </template> -->
      </v-data-table>

      <!-- <v-treeview :items="treeViewItems"></v-treeview> -->
    </v-card>
    <!-- <v-card-text>
      <div class="text-center text-uppercase">
        <div class="animated-text">
          Super Star
          <div class="mt-4">Rajni</div>
        </div>
      </div>
      <div
        class="mt-16 text-uppercase text-center font-weight-bold"
        style="color: ; font-size: 60px; transform: scale(3); color: gold"
      >
        jailer
      </div>
    </v-card-text> -->
    <!-- <v-card flat height="250" max-width="400" class="mx-auto mt-12">
      <v-card-text>
        <v-row dense align="center" justify="center">
          <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
            <v-row dense no-gutters>
              <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
                <v-select
                  label="Select Category"
                  color="purple"
                  :items="categories1"
                  v-model="selectedCategory1"
                  outlined
                  dense
                ></v-select>
              </v-col>
              <v-col cols="12" lg="12" md="12" xl="12" sm="12" xs="12">
                <v-select
                  label="Select sub category"
                  color="purple"
                  :items="subcategories1"
                  v-model="selectedSubCategory1"
                  outlined
                  dense
                ></v-select>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions class="pa-2">
        <v-layout align-center justify-center>
          <v-btn
            small
            depressed
            color="green darken-4"
            dark
            @click="generateAndDownloadExcel"
          >
            <v-icon small>mdi-download</v-icon>
            Download excel</v-btn
          >
        </v-layout>
      </v-card-actions>
    </v-card> -->
    <!-- <v-card flat height="auto" width="auto">
      <multiselect
        v-model="selectedCategory1"
        :options="categories1"
        multiple
        @input="handleCategoryChange"
      ></multiselect>
      <multiselect
        v-model="selectedSubcategory1"
        :options="subcategories"
        multiple
      ></multiselect>
    </v-card> -->
  </div>
</template>

<script>
import saveAs from "file-saver";
import ExcelJS from "exceljs";
// import Multiselect from "vue-multiselect";
// import "vue-multiselect/dist/vue-multiselect.min.css";
export default {
  // components: {
  //   Multiselect,
  // },
  data: () => ({
    snackComp: false,

    singleExpand: false,
    expanded: [],
    tableHeaders: [
      { text: "Category", value: "name" },
      //{ text: "Sub Category", value: "subcategories" },
      { text: "", value: "data-table-expand" },
    ],
    categories: [
      { name: "Sports", subcategories: ["Cricket", "Football"] },
      { name: "Science", subcategories: ["Physics", "Chemistry", "Biology"] },
    ],

    selectedCategory: null,
    selectedSubCategory: null,

    // selectedCategory1: null,
    // selectedSubcategory1: null,
    // categories1: ["Category 1", "Category 2"],
    // categoryDependencies: {
    //   "Category 1": ["Subcategory 1-1", "Subcategory 1-2"],
    //   "Category 2": ["Subcategory 2-1", "Subcategory 2-2"],
    // },
    // subcategories: [],
  }),

  computed: {
    filteredCategories() {
      if (this.selectedCategory) {
        return this.categories.filter((category) => {
          category.name === this.selectedCategory;
          category.subcategories === this.selectedSubCategory;
        });
      }
      return this.categories;
    },
    subcategories() {
      if (this.selectedSubCategory) {
        return this.subcategories.filter((subcategory) => {
          subcategory = this.selectedSubCategory;
          subcategory.subcategories === this.selectedSubCategory;
        });
      }
      return this.subcategories;
    },
  },
  methods: {
    // handleCategoryChange() {
    //   const selectedCategory = this.selectedCategory1;
    //   this.subcategories = this.categoryDependencies[selectedCategory] || [];
    //   this.selectedSubcategory1 = null;
    // },
    async downloadExcel() {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Categories", {
        properties: { tabColor: { argb: "FFC0000" } },
      });

      worksheet.addRow(["Category", "Subcategory"]); // Add header row

      //      Add data rows
      // this.categories.forEach((category) => {
      //   if (category)
      //     worksheet.addRow([category.name, category.subcategories.join(", ")]);
      // });

      // Define the data validation for the category column
      const validationRange = `A2:A${this.categories.length + 1}`;
      console.log(validationRange, "validation range");
      const dv = {
        type: "list",
        formula1: `${this.categories
          .map((category) => category.name)
          .join(",")}`,
        showDropDown: true,
      };

      // Apply the data validation to the category column
      const categoryColumn = worksheet.getColumn(1);
      categoryColumn.eachCell({ includeEmpty: true }, (cell) => {
        cell.dataValidation = dv;
      });
      worksheet.getCell("A1").dataValidation = {
        type: "list",
        allowBlank: true,
        formulae: ['"Sports,Science,News,Education"'],
      };

      // this.categories.forEach((category) => {
      //   if (category.selectedSubcategory) {
      //     worksheet.addRow([category.name, category.selectedSubcategory]);
      //   }
      // });
      worksheet.eachRow((row, rowNumber) => {
        if (rowNumber > 1 && this.categories) {
          // Skip header row
          const subcategoryCell = row.getCell(2); // Column index for "Subcategory"
          const formula = `INDIRECT("'Table1[Subcategories]'",MATCH(A${rowNumber},Table1[Category],0))`;
          subcategoryCell.dataValidation = {
            type: "list",
            formula1: formula,
            showDropDown: true,
          };
        }
      });
      // Generate Excel file buffer
      const excelBuffer = await workbook.xlsx.writeBuffer();

      // // Save Excel file using FileSaver.js
      this.snackComp = true;
      saveAs(new Blob([excelBuffer]), "categories_with_dropdowns.xlsx");
    },
    async generateExcel() {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Sheet1");

      // Example categories and subcategories
      const categories = [
        { name: "Sports", subcategories: ["Football", "Basketball", "Tennis"] },
        { name: "Science", subcategories: ["Physics", "Biology", "Chemistry"] },
        { name: "News", subcategories: ["World", "Politics", "Business"] },
      ];

      worksheet.getCell("A1").value = "Category";
      worksheet.getCell("B1").value = "Subcategory";

      // Add data rows
      categories.forEach((category, rowIndex) => {
        const row = worksheet.getRow(rowIndex + 2); // Start from row 2
        row.getCell("A").value = category.name;

        const formula = `INDIRECT("'${category.name}'!$A$1:$A$${category.subcategories.length}")`;
        row.getCell("B").dataValidation = {
          type: "list",
          formula1: formula,
          showDropDown: true,
        };
      });

      // Generate Excel file buffer
      const excelBuffer = await workbook.xlsx.writeBuffer();

      // Save Excel file using FileSaver.js
      saveAs(new Blob([excelBuffer]), "dynamic_dropdowns.xlsx");
    },
  },
};
</script>
<style>
/* .animated-text {
  font-size: 50px;
  font-weight: bold;
  color: #333;
  animation: colorChange 2s infinite;
}

@keyframes colorChange {
  0% {
    color: #333;
  }
  25% {
    color: darkblue;
  }
  50% {
    color: #e74c3c;
  }
  100% {
    color: yellow;
  }
} */
.navigatorBtn {
  background: #874 !important;
}
</style>
