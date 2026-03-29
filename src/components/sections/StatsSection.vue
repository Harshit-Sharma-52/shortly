<template>
  <section class="bg-[#EFF1F7] px-6 pb-20 md:px-10 md:pb-28 lg:px-0 lg:pb-[120px]">
    <div class="mx-auto max-w-[1110px]">
      <div class="mx-auto max-w-[540px] text-center">
        <h2
          class="text-[28px] font-bold leading-[1.71] tracking-[-0.7px] text-[#34313D] md:text-[40px] md:leading-[1.2] md:tracking-[-1px]"
        >
          Advanced Statistics
        </h2>

        <p
          class="mt-4 text-[16px] leading-7 tracking-[0.11px] text-[#9E9AA8] md:text-[18px] md:leading-8 md:tracking-[0.12px]"
        >
          Track how your links are performing across the web with our advanced
          statistics dashboard.
        </p>
      </div>

      <div class="relative mt-[92px] lg:mt-[100px]">
        <div
          class="absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 bg-[#2BD0D0] lg:left-0 lg:top-1/2 lg:h-2 lg:w-full lg:-translate-y-1/2 lg:translate-x-0"
          aria-hidden="true"
        ></div>

        <div class="relative grid gap-[92px] lg:grid-cols-3 lg:gap-[30px]">
          <article
            v-for="card in statsCards"
            :key="card.title"
            class="relative rounded-[5px] bg-white px-8 pb-10 pt-[77px] text-center lg:text-left"
            :class="card.offset"
          >
            <div
              class="absolute left-1/2 top-0 flex h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#3A3054] lg:left-8 lg:translate-x-0"
            >
              <img :src="card.icon" :alt="card.alt" class="h-10 w-10" />
            </div>

            <h3 class="text-[22px] font-bold text-[#34313D]">
              {{ card.title }}
            </h3>

            <p
              class="mt-3 text-[15px] leading-[1.73] text-[#9E9AA8]"
            >
              {{ card.description }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const statsCards = [
  {
    title: "Brand Recognition",
    description:
      "Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.",
    icon: "/images/icon-brand-recognition.svg",
    alt: "Brand recognition icon",
    offset: "lg:mt-0",
  },
  {
    title: "Detailed Records",
    description:
      "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
    icon: "/images/icon-detailed-records.svg",
    alt: "Detailed records icon",
    offset: "lg:mt-[44px]",
  },
  {
    title: "Fully Customizable",
    description:
      "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
    icon: "/images/icon-fully-customizable.svg",
    alt: "Fully customizable icon",
    offset: "lg:mt-[88px]",
  },
];
</script>