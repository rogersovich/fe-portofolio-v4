<template>
  <video
    ref="video"
    class="w-full aspect-video rounded-lg mb-6"
    :src="src"
    :poster="poster"
    :aria-label="label"
    muted
    loop
    playsinline
    controls
    preload="none"
  ></video>
</template>

<script setup lang="ts">
defineProps<{ src: string; poster: string; label: string }>();

const video = ref<HTMLVideoElement | null>(null);

onMounted(() => {
  const el = video.value;
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.muted = true;
  // Browsers may refuse autoplay (e.g. low power mode); the controls stay usable.
  el.play().catch(() => {});
});
</script>
