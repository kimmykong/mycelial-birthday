<script lang="ts">
  import WordCloud from '$lib/components/WordCloud.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<div class="min-h-screen h-screen relative overflow-hidden" style="background: linear-gradient(to bottom right, #f5e6d3, #e8d4b8, #d4c4a8);">
  <div class="absolute inset-0 w-full h-full">
    <WordCloud adjectives={data.adjectives} />
  </div>
</div>
