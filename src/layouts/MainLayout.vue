<script setup lang="ts">
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/vue";

import Footer from "./components/Footer.vue";

defineProps<{
  title?: string;
}>();
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>
          <div class="px-5">
            {{ title }}
          </div>
        </IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent fullscreen>
      <div class="flex min-h-screen flex-col bg-slate-50">
        <main class="flex-1">
          <slot />
        </main>

        <Footer />
      </div>
    </IonContent>
  </IonPage>
</template>
