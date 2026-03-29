<template>
  <header class="bg-white">
    <div
      class="mx-auto flex max-w-[1110px] items-center justify-between px-6 py-10 md:px-10 lg:px-0"
    >
      <div class="flex items-center gap-11">
        <a href="#" class="shrink-0">
          <img src="/images/logo.svg" alt="Shortly" class="h-8 w-auto" />
        </a>

        <nav class="hidden md:block">
          <ul class="flex items-center gap-8">
            <li>
              <a
                href="#"
                class="text-[15px] font-bold text-[#9E9AA8] transition hover:text-[#34313D] focus:outline-none focus:text-[#34313D]"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-[15px] font-bold text-[#9E9AA8] transition hover:text-[#34313D] focus:outline-none focus:text-[#34313D]"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-[15px] font-bold text-[#9E9AA8] transition hover:text-[#34313D] focus:outline-none focus:text-[#34313D]"
              >
                Resources
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="hidden md:flex md:items-center md:gap-9">
        <a
          href="#"
          class="text-[15px] font-bold text-[#9E9AA8] transition hover:text-[#34313D] focus:outline-none focus:text-[#34313D]"
        >
          Login
        </a>

        <a
          href="#"
          class="rounded-full bg-[#2BD0D0] px-6 py-2.5 text-[15px] font-bold text-white transition hover:bg-[#9AE3E3] focus:outline-none focus:bg-[#9AE3E3]"
        >
          Sign Up
        </a>
      </div>

      <button
        type="button"
        class="md:hidden focus:outline-none focus:ring-2 focus:ring-[#2BD0D0] focus:ring-offset-2"
        @click="isMenuOpen = !isMenuOpen"
        :aria-expanded="isMenuOpen.toString()"
        aria-label="Toggle navigation menu"
      >
        <svg
          class="h-6 w-6 text-[#9E9AA8] transition hover:text-[#34313D]"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            v-if="!isMenuOpen"
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 6l12 12M18 6L6 18"
          />
        </svg>
      </button>
    </div>

    <div v-if="isMenuOpen" class="px-6 pb-6 md:hidden">
      <div class="rounded-[10px] bg-[#3A3054] px-6 py-10">
        <nav>
          <ul class="flex flex-col items-center gap-8">
            <li>
              <a
                href="#"
                class="text-[18px] font-bold text-white transition hover:text-[#2BD0D0] focus:outline-none focus:text-[#2BD0D0]"
                @click="isMenuOpen = false"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-[18px] font-bold text-white transition hover:text-[#2BD0D0] focus:outline-none focus:text-[#2BD0D0]"
                @click="isMenuOpen = false"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-[18px] font-bold text-white transition hover:text-[#2BD0D0] focus:outline-none focus:text-[#2BD0D0]"
                @click="isMenuOpen = false"
              >
                Resources
              </a>
            </li>
          </ul>
        </nav>

        <div class="my-8 h-px w-full bg-white/25"></div>

        <div class="flex flex-col items-center gap-6">
          <a
            href="#"
            class="text-[18px] font-bold text-white transition hover:text-[#2BD0D0] focus:outline-none focus:text-[#2BD0D0]"
          >
            Login
          </a>

          <a
            href="#"
            class="w-full rounded-full bg-[#2BD0D0] py-3 text-center text-[18px] font-bold text-white transition hover:bg-[#9AE3E3] focus:outline-none focus:bg-[#9AE3E3]"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";

const isMenuOpen = ref(false);
</script>
