<template>
  <video
    ref="video"
    class="w-full aspect-video rounded-lg mb-6"
    :src="videoUrl"
    :poster="poster"
    :aria-label="label"
    muted
    loop
    playsinline
    controls
  ></video>
</template>

<script setup lang="ts">
const props = defineProps<{ src: string; poster: string; label: string }>();

const video = ref<HTMLVideoElement | null>(null);
const videoUrl = ref<string>();
let objectUrl = "";
let unmounted = false;

// Safari only plays videos from servers that support range requests, which
// Workers static assets do not. A blob URL works without them.
const loadVideo = async () => {
  try {
    const response = await fetch(props.src);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const blob = await response.blob();
    if (unmounted) return;
    objectUrl = URL.createObjectURL(blob);
    videoUrl.value = objectUrl;
  } catch {
    videoUrl.value = props.src;
  }
};

onMounted(async () => {
  await loadVideo();
  await nextTick();
  const el = video.value;
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.muted = true;
  // Browsers may refuse autoplay (e.g. low power mode); the controls stay usable.
  el.play().catch(() => {});
});

onUnmounted(() => {
  unmounted = true;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
});
</script>
