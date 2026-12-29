<template>
 <div class="flex flex-col h-full">
    <div class="flex items-center h-14 sm:h-16 px-4 border-b shrink-0 gap-3" :style="{ borderColor: 'var(--sidebar-border)' }">
   <div class="sidebar-logo min-w-[2.5rem]">
    <div class="sidebar-logo-ring">
     <div class="sidebar-logo-inner">
      <img src="/icon.png" alt="Namishop" class="sidebar-logo-img" />
     </div>
    </div>
   </div>
   <Transition name="fade-text">
        <span v-show="expanded" class="font-display font-semibold text-lg whitespace-nowrap" style="color: var(--text-primary);">Namishop</span>
   </Transition>
  </div>

  <nav class="flex-1 overflow-y-auto py-3 px-2.5 space-y-1">
      <NavItem v-for="item in navItems" :key="item.to" :item="item" :expanded="expanded" />
  </nav>

    <div class="border-t shrink-0 px-3 py-3 space-y-1" :style="{ borderColor: 'var(--sidebar-border)' }">
      <button @click="$emit('toggleTheme')" class="flex items-center gap-3 w-full rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200" style="color: var(--text-muted);">
        <Sun v-if="isDark" class="w-4 h-4 shrink-0" style="color: var(--rose-primary);" />
        <Moon v-else class="w-4 h-4 shrink-0" style="color: var(--rose-primary);" />
        <Transition name="fade-text"> <span v-show="expanded" class="whitespace-nowrap">{{ isDark ? 'Modo claro' : 'Modo oscuro' }}</span> </Transition>
   </button>

      <div class="flex items-center gap-3 rounded-xl px-3 py-2" :class="expanded ? '' : 'justify-center'">
    <div class="shrink-0">
          <UserAvatar :user="user" :name="displayName" :size="32" :rounded="10" />
    </div>
    <Transition name="fade-text">
     <div v-show="expanded" class="flex-1 min-w-0">
            <p class="text-xs font-semibold truncate" style="color: var(--text-primary);">{{ displayName }} </p>
            <p class="text-[10px] truncate" style="color: var(--text-muted);">{{ roleLabel }} </p>
     </div>
    </Transition>
   </div>

      <button @click="$emit('logout')" class="flex items-center gap-3 w-full rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200" style="color: var(--rose-primary);">
    <LogOut class="w-4 h-4 shrink-0" />
    <Transition name="fade-text"> <span v-show="expanded" class="whitespace-nowrap">Cerrar sesión</span> </Transition>
   </button>
  </div>
 </div>
</template>

<script setup>
import NavItem from '../ui/NavItem.vue'
import UserAvatar from '../ui/UserAvatar.vue'
import { Sun, Moon, LogOut } from '@lucide/vue'

defineProps({
  expanded: Boolean,
  isDark: Boolean,
  user: { type: Object, default: null },
  displayName: String,
  roleLabel: String,
  navItems: Array,
})
defineEmits(['toggleTheme', 'logout'])
</script>

<style scoped>
.sidebar-logo {
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
}
.sidebar-logo-ring {
  width: 100%;
  height: 100%;
  border-radius: 14px;
  padding: 2px;
  background: linear-gradient(135deg, #e88aac, #d46a8a, #b84a6a);
}
.sidebar-logo-inner {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: var(--sidebar-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}
.sidebar-logo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
.fade-text-enter-active, .fade-text-leave-active { transition: opacity 0.2s ease; }
.fade-text-enter-from, .fade-text-leave-to { opacity: 0; }
</style>

