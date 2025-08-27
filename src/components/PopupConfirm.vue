<script setup>
import { Teleport } from 'vue';
import ButtonIcon from './ButtonIcon.vue';

const { isOpen, text } = defineProps({ isOpen: Boolean, text: String });
const emit = defineEmits(['ok', 'cancel']);
</script>

<template>
  <Teleport to="body">
    <div class="cover" v-if="isOpen">
      <div class="popup">
        <span class="title">{{ text }}</span>
        <div class="actions">
          <ButtonIcon class="ok" @click="emit('ok')">Да</ButtonIcon>
          <ButtonIcon class="cancel" @click="emit('cancel')">Нет</ButtonIcon>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.cover {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.582);
  display: flex;
  align-items: center;
  justify-content: center;
}
.popup {
  padding: 21px;
  border-radius: 20px;
  background-color: rgba(0, 0, 0, 0.87);
  min-width: 350px;
  display: flex;
  flex-direction: column;
}
.actions {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  color: rgb(255, 255, 255);
}

.title {
  color: rgb(255, 255, 255);
  text-align: center;
}

.ok {
  color: rgb(0, 0, 0);
  padding: 20px;
  font-size: 15px;
}
.cancel {
  color: black;
  padding: 20px;
}
</style>
