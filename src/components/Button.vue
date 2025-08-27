<script setup></script>

<template>
  <div>
    <button class="button">
      <slot></slot>
    </button>
  </div>
</template>

<style scoped>
.button {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 40px;
  cursor: pointer;
  background: #ffffff;
  transition: all 0.2s ease;
  padding: 12px 24px;

  color: black;
}

.button:hover {
  background: #ffffff85;
  transform: scale(1.1);
}
</style>
