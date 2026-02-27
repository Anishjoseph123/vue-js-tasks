export const myMixin = {
  data: () => ({}),
  methods: {
    myMixin1: () => {
     console.log("Mixin.js file executed")
    },
  },
  created(){
    this.myMixin1()
  }
};
