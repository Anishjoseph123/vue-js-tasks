<!-- /* eslint-disable */ -->
<template>
  <div>
    <h1>Mixin Example</h1>
  </div>
</template>

<script>
import { myMixin } from '@/mixins/Mixins';
export default {
    mixins:[myMixin],
data:()=>({}),
methods:{
    greet(){
        console.log("Mixin Example Vue component executed.")
    }
},
created(){
    this.greet();
}
}
</script>

<style>

</style>