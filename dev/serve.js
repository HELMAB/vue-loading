import Vue from 'vue';
import Dev from './serve.vue';
import IsLoading from '@/entry.esm';

const isLoadingOptions = {
  bg: '#41b883ad',
  slot: `
    <div class="px-5 py-3 bg-gray-800 rounded">
      <h3 class="text-3xl text-white"><i class="fas fa-spinner fa-spin"></i> Loading...</h3>
    </div>
  `,
}

Vue.use(IsLoading, isLoadingOptions);

Vue.config.productionTip = false;
Vue.prototype.isLoadingOptions = isLoadingOptions

new Vue({
  render: (h) => h(Dev),
}).$mount('#app');
