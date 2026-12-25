<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { getLocalizedRouteLocation } from '../app/routes';
import { useAppShell } from '../app/useAppShell';

const { locale, messages } = useAppShell();
const labelSeparator = computed(() => locale.value === 'en' ? ': ' : '：');
const licenseNoticeUrl = 'https://github.com/emu-rabbit/boundary_notes/blob/main/NOTICE.md';
</script>

<template>
  <main class="about-route">
    <div class="home-ambient" aria-hidden="true" />
    <div class="faq-stage">
      <RouterLink class="about-back-action" :to="getLocalizedRouteLocation('about', locale)">
        <span aria-hidden="true">←</span>{{ messages.faq.backToAbout }}
      </RouterLink>

      <h1>{{ messages.faq.title }}</h1>

      <section v-for="entry in messages.faq.entries" :key="entry.question" class="faq-entry">
        <h2>Q{{ labelSeparator }}{{ entry.question }}</h2>
        <p>
          A{{ labelSeparator }}{{ entry.answer }}
          <a v-if="entry.noticeLinkLabel" :href="licenseNoticeUrl" target="_blank" rel="noopener noreferrer">
            {{ entry.noticeLinkLabel }}
          </a>
        </p>
      </section>
    </div>
  </main>
</template>
