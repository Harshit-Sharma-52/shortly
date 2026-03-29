<template>
  <section
    id="shortener"
    class="relative z-10 -mt-20 bg-[#EFF1F7] px-6 pb-8 md:-mt-24 md:px-10 md:pb-24 lg:mt-[84px] lg:px-0 lg:pb-[8px] lg:h-[180px]"
  >
    <div class="mx-auto max-w-[1110px] lg:-translate-y-40">
      <div
        class="rounded-[10px] bg-[#3A3054] bg-[url('/images/bg-shorten-mobile.svg')] bg-right-top bg-no-repeat px-6 py-6 md:rounded-[10px] md:bg-[url('/images/bg-shorten-desktop.svg')] md:px-16 md:py-[52px]"
      >
        <form
          class="flex flex-col gap-4 md:gap-6 lg:flex-row lg:items-start"
          @submit.prevent="handleSubmit"
          novalidate
        >
          <div class="w-full">
            <input
              v-model.trim="url"
              type="text"
              placeholder="Shorten a link here..."
              :aria-invalid="error ? 'true' : 'false'"
              :aria-describedby="error ? 'url-error' : undefined"
              class="w-full rounded-[5px] border-[3px] bg-white px-4 py-3 text-[16px] leading-9 tracking-[0.11px] text-[#34313D] outline-none placeholder:text-[rgba(52,49,61,0.5)] md:h-16 md:px-8 md:text-[20px] md:tracking-[0.15px]"
              :class="
                error
                  ? 'border-[#F46363] placeholder:text-[#F46363]/50'
                  : 'border-transparent focus:border-[#2BD0D0]'
              "
            />

            <p
              v-if="error"
              id="url-error"
              class="mt-1 text-[12px] italic text-[#F46363] md:mt-2 md:text-[16px]"
            >
              {{ error }}
            </p>
          </div>

          <button
            type="submit"
            class="shrink-0 rounded-[5px] bg-[#2BD0D0] px-10 py-3 text-[18px] font-bold text-white transition hover:bg-[#9AE3E3] focus:outline-none focus:ring-2 focus:ring-[#2BD0D0] focus:ring-offset-2 focus:ring-offset-[#3A3054] md:h-16 md:min-w-[188px]"
            :disabled="isLoading"
            :class="isLoading ? 'cursor-not-allowed opacity-70' : ''"
          >
            {{ isLoading ? "Shortening..." : "Shorten It!" }}
          </button>
        </form>
      </div>

      <div
        v-if="links.length === 0"
        class="mt-6 rounded-[5px] bg-white px-6 py-5 text-center text-[16px] text-[#9E9AA8] md:mt-6"
      >
        Your shortened links will appear here.
      </div>

      <div v-else class="mt-6 space-y-4">
        <article
          v-for="link in links"
          :key="link.id"
          class="overflow-hidden rounded-[5px] bg-white md:p-4 lg:flex lg:items-center lg:justify-between"
        >
          <div
            class="border-b border-black/10 px-4 py-3 md:border-b-0 md:px-2 md:py-0 lg:min-w-0 lg:flex-1"
          >
            <p class="truncate text-[16px] text-[#34313D] md:text-[20px]">
              {{ link.originalUrl }}
            </p>
          </div>

          <div
            class="flex flex-col gap-3 px-4 py-4 md:px-2 md:py-0 lg:ml-6 lg:flex-row lg:items-center"
          >
            <a
              :href="link.shortUrl"
              target="_blank"
              rel="noreferrer"
              class="text-[16px] text-[#2BD0D0] hover:underline focus:outline-none focus:underline md:text-[20px]"
            >
              {{ link.shortUrl }}
            </a>

            <button
              type="button"
              class="rounded-[5px] px-8 py-[10px] text-[15px] font-bold text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2"
              :class="
                copiedId === link.id
                  ? 'bg-[#3A3054] focus:ring-[#3A3054]'
                  : 'bg-[#2BD0D0] hover:bg-[#9AE3E3] focus:ring-[#2BD0D0]'
              "
              @click="copyLink(link)"
            >
              {{ copiedId === link.id ? "Copied!" : "Copy" }}
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import { shortenUrl } from "../../utils/urlShortener.js";

const url = ref("");
const error = ref("");
const isLoading = ref(false);
const links = ref([]);
const copiedId = ref(null);

function isValidUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function handleSubmit() {
  error.value = "";

  if (!url.value) {
    error.value = "Please add a link";
    return;
  }

  if (!isValidUrl(url.value)) {
    error.value = "Please enter a valid URL";
    return;
  }

  isLoading.value = true;

  try {
    const result = await shortenUrl(url.value);

    links.value.unshift({
      id: crypto.randomUUID(),
      originalUrl: result.originalUrl,
      shortUrl: result.shortUrl,
    });

    url.value = "";
  } catch (err) {
    error.value = err.message || "Failed to shorten link";
  } finally {
    isLoading.value = false;
  }
}

let copyTimeout;

async function copyLink(link) {
  try {
    await navigator.clipboard.writeText(link.shortUrl);
    copiedId.value = link.id;

    clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => {
      copiedId.value = null;
    }, 2000);
  } catch {
    copiedId.value = null;
  }
}

onMounted(() => {
  const savedLinks = localStorage.getItem("shortly-links");
  if (savedLinks) {
    links.value = JSON.parse(savedLinks);
  }
});

watch(
  links,
  (newLinks) => {
    localStorage.setItem("shortly-links", JSON.stringify(newLinks));
  },
  { deep: true }
);
</script>