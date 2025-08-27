<script setup></script>

<template>
  <button class="buttonIcon-big">
    <slot />
  </button>
</template>

<style scoped>
.buttonIcon-big {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.705);
  transition: all 0.3s ease;
  border: 3px solid #1c1c1c;
  width: 48px;
  height: 48px;
  position: relative;
}

.buttonIcon-big:hover {
  background: #ffffff;
  transform: scale(1.1);
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.6);
}

.buttonIcon-big:active {
  transform: scale(0.95);
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
}

/* Свечение при фокусе */
.buttonIcon-big:focus {
  outline: none;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
}

/* Анимация пульсации для активной кнопки */
.buttonIcon-big.active {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(255, 255, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 255, 255, 0);
  }
}
</style>
