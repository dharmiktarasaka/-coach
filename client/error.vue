<template>
  <div class="np-err">
    <div class="np-err-card">
      <span class="np-err-code">{{ error?.statusCode || 404 }}</span>
      <h1 class="np-err-title">Page Not Found</h1>
      <p class="np-err-desc">
        The page you requested could not be found. Choose where you would like to go next.
      </p>
      <div class="np-err-actions">
        <NuxtLink to="/" class="np-err-btn primary">Return to Homepage</NuxtLink>
        <NuxtLink to="/programmes" class="np-err-btn">Explore Programmes</NuxtLink>
        <NuxtLink to="/blog" class="np-err-btn">Read the Blog</NuxtLink>
        <NuxtLink to="/#enquire" class="np-err-btn">Book a Conversation</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ error?: { statusCode?: number; message?: string } }>()

useSeoMeta({
  title: 'Page Not Found — The Narayan Presence',
  description: 'The requested page could not be found on The Narayan Presence.'
})
</script>

<style scoped>
.np-err {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background: #0f1233;
  color: #F8F5EF;
  font-family: 'DM Sans', system-ui, sans-serif;
}
.np-err-card {
  max-width: 520px;
  width: 100%;
  background: #171B48;
  border: 1px solid rgba(217, 170, 85, 0.35);
  border-radius: 24px;
  padding: 40px 28px;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}
.np-err-code {
  display: inline-block;
  font-size: 48px;
  font-weight: 800;
  color: #D9AA55;
  line-height: 1;
}
.np-err-title {
  margin: 12px 0 10px;
  font-family: 'Fraunces', Georgia, serif;
  font-size: 30px;
  font-weight: 400;
  color: #F8F5EF;
}
.np-err-desc {
  margin: 0 auto 24px;
  font-size: 15px;
  line-height: 1.6;
  color: #d6d6ea;
  max-width: 38ch;
}
.np-err-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.np-err-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  color: #F8F5EF;
  border: 1px solid rgba(248, 245, 239, 0.25);
  background: rgba(255, 255, 255, 0.05);
}
.np-err-btn.primary {
  background: #D9AA55;
  color: #0f1233;
  border-color: #D9AA55;
}
@media (max-width: 480px) {
  .np-err-actions { grid-template-columns: 1fr; }
}
</style>
