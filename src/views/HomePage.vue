<script setup lang="ts">
import MainLayout from "@/layouts/MainLayout.vue";
</script>

<template>
  <MainLayout title="Home">
    <div class="grid min-h-screen place-content-center">
      <h2 class="mb-3 text-center text-xl font-semibold">Go to Weather?</h2>
      <router-link
        to="/weather"
        class="rounded-xl bg-blue-500 px-5 py-3 text-center font-medium text-white transition hover:bg-blue-600"
      >
        Weather
      </router-link>
    </div>
  </MainLayout>
</template>
