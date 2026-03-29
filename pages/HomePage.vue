<template>
  <div class="min-h-screen">
    <SiteHeader />
    <main>
      <HeroSection />
      <ShortenerSection />
      <StatsSection />
      <BoostSection />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteHeader from "../src/components/layout/SiteHeader.vue";
import SiteFooter from "../src/components/layout/SiteFooter.vue";
import HeroSection from "../src/components/sections/HeroSection.vue";
import ShortenerSection from "../src/components/sections/ShortenerSection.vue";
import StatsSection from "../src/components/sections/StatsSection.vue";
import BoostSection from "../src/components/sections/BoostSection.vue";
</script>