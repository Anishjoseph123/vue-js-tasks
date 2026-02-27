<template>
  <v-app>
    <!-- <router-view /> -->
    <!-- <AboutView/> -->
    <!-- <LearnGql/> -->
    <!-- <UsersList/> -->
    <!-- <GridApp2 /> -->
    <!-- <DataTable/> -->
    <!-- <ComputedProperties/> -->
    <!-- <VueWatchers/> -->
    <!-- <MixinExample/> -->
    <!-- <LoginForm/> -->
    <!-- <ExcelSheet />
    <DynamicDropDown /> -->
    <!-- <IndianFlag /> -->
    <!-- <DragDropExcel /> -->
    <!-- <DragnDrop /> -->
    <ExcelSheet2 />
  </v-app>
</template>

<script>
// import DragnDrop from "./components/DragnDrop.vue";
// import DragDropExcel from "./components/DragDropExcel.vue";
// import DynamicDropDown from "./components/DynamicDropDown.vue";
// import ExcelSheet from "./components/ExcelSheet.vue";
// import IndianFlag from "./components/IndianFlag.vue";
import ExcelSheet2 from "./components/ExcelSheet/ExcelSheet2.vue";
// import MixinExample from './components/MixinExample.vue';
// import LearnGql from './views/LearnGql.vue';
// import ComputedProperties from './components/ComputedProperties.vue';
// import AboutView from './views/AboutView.vue';
// import DataTable from "./components/DataTable.vue";
// import GridApp2 from "./components/GridApp2";
// import VueWatchers from './components/VueWatchers.vue';
// import UsersList from './components/UsersList.vue';
// import LoginForm from "./views/LoginForm.vue";
export default {
  name: "App",
  data: () => ({}),

  // components: { AboutView },
  components: {
    // LearnGql,
    // GridApp2,
    // MixinExample
    ExcelSheet2,
    // DynamicDropDown,
    // IndianFlag,
  },
};
</script>
<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
</style>
