<template>
  <IndexCN v-if="locale === 'zh-CN'"></IndexCN>
  <IndexEN v-else></IndexEN>
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IndexCN from './components/cn.vue'
import IndexEN from './components/en.vue'

const { locale } = useI18n()
</script>
<style scoped lang="less"></style>
