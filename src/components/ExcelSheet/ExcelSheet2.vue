<template>
  <div>
    <v-card>
      <v-toolbar dense flat>
        <v-spacer></v-spacer>
        <v-tooltip bottom color="#444">
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              v-on="on"
              v-bind="attrs"
              depressed
              color="success"
              small
              @click="downloadExcel"
              >Download Excel</v-btn
            >
          </template>
          <span>Download Excel</span>
        </v-tooltip>
      </v-toolbar>
      <!-- <v-data-table dense :headers="tableHeaders" :items="categories" item-key="name">
        <template v-slot:[`item.subcategories`]="{ item }">
          <v-treeview :items="item.subcategories" activatable></v-treeview>
        </template>
      </v-data-table> -->
      <v-data-table
        :headers="tableHeaders"
        dense
        :items="categories"
        show-expand
        single-expand
        @expand="onRowExpand"
        @collapse="onRowCollapse"
      >
        <template v-slot:expanded-item="{ item }">
          <!-- <v-select
            v-model="item.selectedSubcategory"
            :items="item.subcategories"
            label="Subcategory"
          ></v-select> -->{{ item.subcategories.join(",") }}
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script>
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
export default { 
  data: () => ({
    tableHeaders: [
      { text: "Category", value: "name" },
      // Add more header columns if needed
    ],
    categories: [
      {
        name: "Sports",
        subcategories: ["Cricket", "Football"],
        selectedSubcategory: "",
      },
      {
        name: "Science",
        subcategories: ["Physics", "Chemistry", "Biology"],
        selectedSubcategory: "",
      },
      // Add more categories here
    ],
    expandedItems: [],
  }),
  methods: {
    onRowExpand(item) {
      if (!this.expandedItems.includes(item)) {
        this.expandedItems.push(item);
      }
    },
    onRowCollapse(item) {
      const index = this.expandedItems.indexOf(item);
      if (index !== -1) {
        this.expandedItems.splice(index, 1);
      }
    },
    async downloadExcel() {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Categories");

      worksheet.addRow(["Category", "Subcategory"]); // Add header row
      worksheet.getCell("A1").dataValidation = {
        type: "list",
        allowBlank: true,
        formulae: ['"Sports,Science,News,Education"'],
      };

      // Add data rows for expanded items
      this.expandedItems.forEach((category) => {
        if (category.selectedSubcategory) {
          worksheet.addRow([category.name, category.selectedSubcategory]);
        }
      });
      worksheet.eachRow((row, rowNumber) => {
        if (rowNumber > 1) {
          // Skip header row
          const subcategoryCell = row.getCell(2); // Column index for "Subcategory"
          const formula = `INDIRECT("Table1[Subcategories]",MATCH(A${rowNumber},Table1[Category],0))`;
          subcategoryCell.dataValidation = {
            type: "list",
            formula1: formula,
            showDropDown: true,
          };
        }
      });
      // Generate Excel file buffer
      const excelBuffer = await workbook.xlsx.writeBuffer();

      // Save Excel file using FileSaver.js
      saveAs(new Blob([excelBuffer]), "categories_with_dropdowns.xlsx");
    },
    // async downloadExcel() {
    //   const workbook = new ExcelJS.Workbook();
    //   const worksheet = workbook.addWorksheet("Categories");

    //   worksheet.addRow(["Category", "Subcategory"]); // Add header row

    //   // Convert treeview items to flat array
    //   const flatItems = this.flattenTreeviewItems(this.categories);

    //   // Add data rows
    //   flatItems.forEach((item) => {
    //     const subcategories = item.subcategories
    //       ? item.subcategories.map((child) => child.name).join(", ")
    //       : "";
    //     worksheet.addRow([item.name, subcategories]);
    //   });

    //   // Generate Excel file buffer
    //   const excelBuffer = await workbook.xlsx.writeBuffer();

    //   // Save Excel file using FileSaver.js
    //   saveAs(new Blob([excelBuffer]), "categories.xlsx");
    // },
    // flattenTreeviewItems(items) {
    //   const flatItems = [];
    //   items.forEach((item) => {
    //     flatItems.push(item);
    //     if (item.subcategories) {
    //       flatItems.push(...this.flattenTreeviewItems(item.subcategories));
    //     }
    //   });
    //   return flatItems;
    // },
  },
};
</script>

<style></style>
