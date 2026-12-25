<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isDark
        ? (isScrolled
            ? 'bg-[#171B48]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/25 py-3'
            : 'bg-[#171B48]/90 backdrop-blur-sm border-b border-white/10 py-3.5')
        : (isScrolled
            ? 'bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#EAE2D4] shadow-sm py-3'
            : 'bg-[#FAFAFA]/90 backdrop-blur-sm border-b border-[#EAE2D4]/70 py-3.5')
    ]"
  >
    <UiContainer size="xl">
      <div class="flex items-center justify-between gap-4">
        <!-- Left: Circular Lotus Badge + Serif Brand Name -->
        <NuxtLink
          to="/"
          class="flex items-center gap-3.5 group focus:outline-none shrink-0"
          title="The Narayan Presence"
        >
          <span
            class="w-11 h-11 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-sm border border-white/40 transition-transform duration-300 group-hover:scale-105 shrink-0"
          >
            <img
              src="/logo.png"
              alt="The Narayan Presence"
              class="w-9 h-9 object-contain"
            />
          </span>
          <span
            class="font-serif text-[20px] sm:text-[23px] font-semibold tracking-tight transition-colors whitespace-nowrap"
            :class="isDark ? 'text-white group-hover:text-[#F8D78B]' : 'text-[#171844] group-hover:text-[#8C6D57]'"
          >
            The Narayan Presence
          </span>
        </NuxtLink>

        <!-- Center: Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-6 xl:gap-7">
          <NuxtLink
            to="/"
            class="text-[15px] font-medium transition-colors"
            :class="[
              isDark
                ? ($route.path === '/' ? 'text-[#F8D78B]' : 'text-white/90 hover:text-[#F8D78B]')
                : ($route.path === '/' ? 'text-[#171844] font-semibold' : 'text-[#171844]/80 hover:text-[#171844]')
            ]"
          >
            Home
          </NuxtLink>

          <NuxtLink
            to="/about"
            class="text-[15px] font-medium transition-colors"
            :class="[
              isDark
                ? ($route.path === '/about' ? 'text-[#F8D78B]' : 'text-white/90 hover:text-[#F8D78B]')
                : ($route.path === '/about' ? 'text-[#171844] font-semibold' : 'text-[#171844]/80 hover:text-[#171844]')
            ]"
          >
            About
          </NuxtLink>

          <!-- Dropdown: Services -->
          <div
            class="relative group"
            @mouseenter="activeDropdown = 'services'"
            @mouseleave="activeDropdown = null"
          >
            <button
              type="button"
              class="flex items-center gap-1.5 text-[15px] font-medium transition-colors cursor-pointer py-1"
              :class="[
                isDark
                  ? (activeDropdown === 'services' ? 'text-[#F8D78B]' : 'text-white/90 hover:text-[#F8D78B]')
                  : (activeDropdown === 'services' ? 'text-[#171844]' : 'text-[#171844]/80 hover:text-[#171844]')
              ]"
            >
              <span>Services</span>
              <svg class="w-3.5 h-3.5 text-[#D9AA55] transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              v-show="activeDropdown === 'services'"
              class="absolute top-full left-0 w-72 pt-3 z-50"
            >
              <div
                class="rounded-2xl p-2.5 border backdrop-blur-xl"
                :class="isDark
                  ? 'bg-[#141845] border-[#D9AA55]/30 shadow-2xl shadow-black/60 text-[#F8F5EF]'
                  : 'bg-white border-[#EAE2D4] shadow-xl shadow-[#171844]/10 text-[#171844]'"
              >
                <div class="space-y-1">
                  <NuxtLink
                    v-for="item in servicesLinks"
                    :key="item.to"
                    :to="item.to"
                    class="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors group/item"
                    :class="[
                      isDark
                        ? ($route.path === item.to ? 'bg-[#0f1233] text-[#F8D78B] border border-[#D9AA55]/30' : 'text-[#F8F5EF] hover:bg-[#0f1233] hover:text-[#F8D78B]')
                        : ($route.path === item.to ? 'bg-[#171844] text-[#F8D78B]' : 'text-[#171844] hover:bg-[#171844] hover:text-[#F8D78B]')
                    ]"
                    @click="activeDropdown = null"
                  >
                    <div>
                      <div>{{ item.label }}</div>
                      <div
                        class="text-[11px] font-normal"
                        :class="isDark ? 'text-[#b4b4d4]' : 'text-[#8C6D57] group-hover/item:text-[#EAE2D4]'"
                      >
                        {{ item.desc }}
                      </div>
                    </div>
                    <svg class="w-3.5 h-3.5 opacity-60 group-hover/item:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Dropdown: Programmes -->
          <div
            class="relative group"
            @mouseenter="activeDropdown = 'programmes'"
            @mouseleave="activeDropdown = null"
          >
            <button
              type="button"
              class="flex items-center gap-1.5 text-[15px] font-medium transition-colors cursor-pointer py-1"
              :class="[
                isDark
                  ? (activeDropdown === 'programmes' ? 'text-[#F8D78B]' : 'text-white/90 hover:text-[#F8D78B]')
                  : (activeDropdown === 'programmes' ? 'text-[#171844]' : 'text-[#171844]/80 hover:text-[#171844]')
              ]"
            >
              <span>Programmes</span>
              <svg class="w-3.5 h-3.5 text-[#D9AA55] transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              v-show="activeDropdown === 'programmes'"
              class="absolute top-full left-0 w-72 pt-3 z-50"
            >
              <div
                class="rounded-2xl p-2.5 border backdrop-blur-xl"
                :class="isDark
                  ? 'bg-[#141845] border-[#D9AA55]/30 shadow-2xl shadow-black/60 text-[#F8F5EF]'
                  : 'bg-white border-[#EAE2D4] shadow-xl shadow-[#171844]/10 text-[#171844]'"
              >
                <div class="space-y-1">
                  <NuxtLink
                    v-for="item in programmesLinks"
                    :key="item.to"
                    :to="item.to"
                    class="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors group/item"
                    :class="[
                      isDark
                        ? ($route.path === item.to ? 'bg-[#0f1233] text-[#F8D78B] border border-[#D9AA55]/30' : 'text-[#F8F5EF] hover:bg-[#0f1233] hover:text-[#F8D78B]')
                        : ($route.path === item.to ? 'bg-[#171844] text-[#F8D78B]' : 'text-[#171844] hover:bg-[#171844] hover:text-[#F8D78B]')
                    ]"
                    @click="activeDropdown = null"
                  >
                    <div>
                      <div>{{ item.label }}</div>
                      <div
                        class="text-[11px] font-normal"
                        :class="isDark ? 'text-[#b4b4d4]' : 'text-[#8C6D57] group-hover/item:text-[#EAE2D4]'"
                      >
                        {{ item.desc }}
                      </div>
                    </div>
                    <svg class="w-3.5 h-3.5 opacity-60 group-hover/item:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Dropdown: Locations -->
          <div
            class="relative group"
            @mouseenter="activeDropdown = 'locations'"
            @mouseleave="activeDropdown = null"
          >
            <button
              type="button"
              class="flex items-center gap-1.5 text-[15px] font-medium transition-colors cursor-pointer py-1"
              :class="[
                isDark
                  ? (activeDropdown === 'locations' ? 'text-[#F8D78B]' : 'text-white/90 hover:text-[#F8D78B]')
                  : (activeDropdown === 'locations' ? 'text-[#171844]' : 'text-[#171844]/80 hover:text-[#171844]')
              ]"
            >
              <span>Locations</span>
              <svg class="w-3.5 h-3.5 text-[#D9AA55] transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              v-show="activeDropdown === 'locations'"
              class="absolute top-full left-0 w-72 pt-3 z-50"
            >
              <div
                class="rounded-2xl p-2.5 border backdrop-blur-xl"
                :class="isDark
                  ? 'bg-[#141845] border-[#D9AA55]/30 shadow-2xl shadow-black/60 text-[#F8F5EF]'
                  : 'bg-white border-[#EAE2D4] shadow-xl shadow-[#171844]/10 text-[#171844]'"
              >
                <div class="space-y-1">
                  <NuxtLink
                    v-for="item in locationLinks"
                    :key="item.to"
                    :to="item.to"
                    class="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors group/item"
                    :class="[
                      isDark
                        ? ($route.path === item.to ? 'bg-[#0f1233] text-[#F8D78B] border border-[#D9AA55]/30' : 'text-[#F8F5EF] hover:bg-[#0f1233] hover:text-[#F8D78B]')
                        : ($route.path === item.to ? 'bg-[#171844] text-[#F8D78B]' : 'text-[#171844] hover:bg-[#171844] hover:text-[#F8D78B]')
                    ]"
                    @click="activeDropdown = null"
                  >
                    <div>
                      <div>{{ item.label }}</div>
                      <div
                        class="text-[11px] font-normal"
                        :class="isDark ? 'text-[#b4b4d4]' : 'text-[#8C6D57] group-hover/item:text-[#EAE2D4]'"
                      >
                        {{ item.desc }}
                      </div>
                    </div>
                    <svg class="w-3.5 h-3.5 opacity-60 group-hover/item:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <NuxtLink
            to="/blog"
            class="text-[15px] font-medium transition-colors"
            :class="[
              isDark
                ? ($route.path.startsWith('/blog') ? 'text-[#F8D78B]' : 'text-white/90 hover:text-[#F8D78B]')
                : ($route.path.startsWith('/blog') ? 'text-[#171844] font-semibold' : 'text-[#171844]/80 hover:text-[#171844]')
            ]"
          >
            Blog
          </NuxtLink>

          <NuxtLink
            to="/contact"
            class="text-[15px] font-medium transition-colors"
            :class="[
              isDark
                ? ($route.path === '/contact' ? 'text-[#F8D78B]' : 'text-white/90 hover:text-[#F8D78B]')
                : ($route.path === '/contact' ? 'text-[#171844] font-semibold' : 'text-[#171844]/80 hover:text-[#171844]')
            ]"
          >
            Contact
          </NuxtLink>
        </nav>

        <!-- Right: Circular Moon/Theme Button + Pill CTA -->
        <div class="flex items-center gap-3 shrink-0">
          <!-- Theme Toggle Circle -->
          <button
            type="button"
            id="theme-toggle"
            @click="toggleTheme"
            class="w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9AA55]"
            :class="isDark
              ? 'border-white/25 hover:border-[#D9AA55]/70 text-white hover:text-[#F8D78B] bg-transparent'
              : 'border-[#171844]/20 hover:border-[#171844]/50 text-[#171844] bg-white'"
            :title="isDark ? 'Switch to Light theme' : 'Switch to Dark theme'"
            :aria-label="isDark ? 'Switch to Light theme' : 'Switch to Dark theme'"
          >
            <svg v-if="isDark" class="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <svg v-else class="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>

          <!-- Primary Pill CTA -->
          <NuxtLink
            to="/contact"
            class="hidden sm:inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#E0B358] hover:bg-[#eab95e] text-[#0F1233] font-semibold text-[15px] transition-all duration-200 shadow-sm hover:scale-[1.02] whitespace-nowrap"
          >
            Book a conversation
          </NuxtLink>

          <!-- Mobile Hamburger -->
          <button
            type="button"
            class="lg:hidden p-2 rounded-full border transition-colors cursor-pointer shrink-0"
            :class="isDark ? 'border-white/25 text-white hover:bg-white/10' : 'border-[#171844]/20 text-[#171844] hover:bg-[#EAE2D4]/50'"
            aria-label="Toggle mobile menu"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <svg v-if="!isMobileMenuOpen" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-5 h-5 text-[#F8D78B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </UiContainer>

    <!-- Mobile Drawer -->
    <ClientOnly>
      <Teleport to="body">
        <div
          v-if="isMobileMenuOpen"
          class="lg:hidden fixed inset-0 z-[100] flex flex-col h-[100dvh] w-screen overflow-hidden"
          :class="isDark ? 'bg-[#0f1233] text-[#F8F5EF]' : 'bg-[#FAFAFA] text-[#171844]'"
        >
          <div
            class="flex items-center justify-between px-4 py-3.5 border-b shrink-0"
            :class="isDark ? 'border-white/10 bg-[#171B48]' : 'border-[#EAE2D4] bg-[#FAFAFA]'"
          >
            <NuxtLink to="/" class="flex items-center gap-3 shrink-0" @click="isMobileMenuOpen = false">
              <span class="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="The Narayan Presence" class="w-8 h-8 object-contain" />
              </span>
              <span class="font-serif text-lg font-semibold" :class="isDark ? 'text-white' : 'text-[#171844]'">
                The Narayan Presence
              </span>
            </NuxtLink>

            <button
              type="button"
              class="w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer"
              :class="isDark ? 'border-white/20 text-[#F8D78B]' : 'border-[#171844]/20 text-[#171844]'"
              aria-label="Close menu"
              @click="isMobileMenuOpen = false"
            >
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="flex-1 overflow-y-auto p-5 space-y-5">
            <NuxtLink
              to="/contact"
              class="block w-full py-3.5 rounded-full bg-[#E0B358] text-[#0F1233] font-semibold text-center text-sm"
              @click="isMobileMenuOpen = false"
            >
              Book a conversation
            </NuxtLink>

            <div class="space-y-1">
              <NuxtLink to="/" class="block px-3 py-2.5 rounded-xl text-base font-medium" @click="isMobileMenuOpen = false">Home</NuxtLink>
              <NuxtLink to="/about" class="block px-3 py-2.5 rounded-xl text-base font-medium" @click="isMobileMenuOpen = false">About</NuxtLink>
              <NuxtLink to="/blog" class="block px-3 py-2.5 rounded-xl text-base font-medium" @click="isMobileMenuOpen = false">Blog</NuxtLink>
              <NuxtLink to="/contact" class="block px-3 py-2.5 rounded-xl text-base font-medium" @click="isMobileMenuOpen = false">Contact</NuxtLink>
            </div>

            <div class="space-y-1 pt-2 border-t border-white/10">
              <div class="text-[11px] font-bold uppercase tracking-wider px-3 py-1 text-[#D9AA55]">Services</div>
              <NuxtLink
                v-for="item in servicesLinks"
                :key="item.to"
                :to="item.to"
                class="block px-3 py-2 rounded-xl text-sm font-medium"
                @click="isMobileMenuOpen = false"
              >
                {{ item.label }}
              </NuxtLink>
            </div>

            <div class="space-y-1 pt-2 border-t border-white/10">
              <div class="text-[11px] font-bold uppercase tracking-wider px-3 py-1 text-[#D9AA55]">Programmes</div>
              <NuxtLink
                v-for="item in programmesLinks"
                :key="item.to"
                :to="item.to"
                class="block px-3 py-2 rounded-xl text-sm font-medium"
                @click="isMobileMenuOpen = false"
              >
                {{ item.label }}
              </NuxtLink>
            </div>

            <div class="space-y-1 pt-2 border-t border-white/10">
              <div class="text-[11px] font-bold uppercase tracking-wider px-3 py-1 text-[#D9AA55]">Locations</div>
              <NuxtLink
                v-for="item in locationLinks"
                :key="item.to"
                :to="item.to"
                class="block px-3 py-2 rounded-xl text-sm font-medium"
                @click="isMobileMenuOpen = false"
              >
                {{ item.label }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </Teleport>
    </ClientOnly>
  </header>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '~/composables/useTheme'

const route = useRoute()
const { isDark, toggleTheme, initTheme } = useTheme()

const activeDropdown = ref<string | null>(null)
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

watch(() => route.fullPath, () => {
  isMobileMenuOpen.value = false
  activeDropdown.value = null
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})

onMounted(() => {
  initTheme()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  window.removeEventListener('scroll', handleScroll)
})

const servicesLinks = [
  { to: '/coaching', label: '1-to-1 Coaching', desc: 'Private, tailored clarity & life coaching' },
  { to: '/workshops', label: 'Workshops & Events', desc: 'Live experiential Clarity Reset sessions' },
  { to: '/courses', label: 'Courses', desc: 'Curated deep-dive training programs' },
  { to: '/products', label: 'Books & Digital Products', desc: 'Practical toolkits and publications' },
  { to: '/methodology', label: 'Our Methodology', desc: 'Framework for sustainable growth' }
]

const programmesLinks = [
  { to: '/programs', label: 'All Programmes', desc: 'Structured personal & business growth' },
  { to: '/membership', label: 'Membership', desc: 'Ongoing support, network & tools' },
  { to: '/community', label: 'Community', desc: 'Peer reflection and guided circles' },
  { to: '/resources', label: 'Resources & Guides', desc: 'Worksheets, tools & free resets' },
  { to: '/shop', label: 'Shop', desc: 'Narayan Presence Store & Products' }
]

const locationLinks = [
  { to: '/blog/certified-life-coach-what-it-means-and-how-to-become-one-in-gota-ahmedabad-india', label: 'Ahmedabad & Gota', desc: 'In-person & Gujarat coaching guide' },
  { to: '/blog/overthinking-coach-in-indore-how-to-stop-overthinking-and-regain-mental-clarity', label: 'Indore (Online)', desc: 'Online mental clarity coaching for Indore' },
  { to: '/coaching', label: 'Online Worldwide', desc: '1-to-1 sessions via Google Meet' }
]
</script>
