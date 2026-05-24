<script setup lang="ts">
import { computed, ref } from "vue";

import { IonSpinner } from "@ionic/vue";

import MainLayout from "@/layouts/MainLayout.vue";

import { useQuery } from "@tanstack/vue-query";
import { getWeather } from "@/services/weather.service";

const visibleCount = ref(10);

const formatDate = (date: string) => {
  // Senin, 24 Mei 2026 07:00
  return new Date(date).toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const { data, isLoading, isError } = useQuery({
  queryKey: ["weather"],
  queryFn: getWeather,

  refetchInterval: 30000,
  refetchIntervalInBackground: true,
  refetchOnMount: true,
  refetchOnWindowFocus: true,
});

const weatherData = computed(() => {
  if (!data.value) return [];

  return data.value.hourly.time.map((time: string, index: number) => ({
    time,
    temperature: data.value.hourly.temperature_2m[index],
  }));
});

const showMore = () => {
  visibleCount.value += 10;
};

const showLess = () => {
  visibleCount.value = 10;
};
</script>

<template>
  <MainLayout title="Weather">
    <div class="min-h-screen bg-gray-100 py-10">
      <div class="mx-auto max-w-3xl px-4">
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-gray-800">Weather Forecast</h1>
          <p class="mt-1 text-gray-500">Data prakiraan cuaca Jakarta</p>
        </div>
        <div v-if="isLoading" class="mt-20 flex justify-center">
          <IonSpinner name="crescent" />
        </div>
        <div v-else-if="isError" class="rounded-xl bg-red-100 p-4 text-red-500">
          Gagal mengambil data cuaca
        </div>
        <template v-else>
          <div class="grid gap-4">
            <div
              v-for="(item, index) in weatherData.slice(0, visibleCount)"
              :key="index"
              class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="mb-1 text-sm text-gray-400">Waktu</p>

                  <h2 class="font-semibold text-gray-800">
                    {{ formatDate(item.time) }}
                  </h2>
                </div>

                <div class="text-right">
                  <p class="mb-1 text-sm text-gray-400">Suhu</p>

                  <h1 class="text-3xl font-bold text-blue-500">
                    {{ item.temperature }}°C
                  </h1>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-6 flex gap-3">
            <button
              v-if="visibleCount < weatherData.length"
              @click="showMore"
              class="rounded-xl bg-blue-500 px-5 py-3 font-medium text-white transition hover:bg-blue-600"
            >
              Show More
            </button>

            <button
              v-if="visibleCount > 10"
              @click="showLess"
              class="rounded-xl bg-gray-500 px-5 py-3 font-medium text-white transition hover:bg-gray-600"
            >
              Show Less
            </button>

            <router-link
              to="/home"
              class="cursor-pointer rounded-xl bg-gray-300 px-5 py-3 text-center font-medium text-gray-700 transition hover:bg-gray-400"
            >
              Back to Home
            </router-link>
          </div>
        </template>
      </div>
    </div>
  </MainLayout>
</template>
