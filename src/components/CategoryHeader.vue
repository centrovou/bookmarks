<script setup>
import { ref, watch } from 'vue';
import IconDelete from '../icons/IconDelete.vue';
import IconEdit from '../icons/IconEdit.vue';
import ButtonIcon from './ButtonIcon.vue';
import InputString from './InputString.vue';
import IconOk from '../icons/IconOk.vue';
import { useCategoriesStore } from '../stores/categories.store';
import { useRouter } from 'vue-router';

const { category } = defineProps({ category: Object });

const router = useRouter();
const isEdited = ref(false);
const newCategoryName = ref(category.name);
const categoryStore = useCategoriesStore();

watch(
  () => category,
  (newCategory) => {
    isEdited.value = false;
    newCategoryName.value = newCategory.name;
  },
  { immediate: true },
);

function toggleEdit() {
  isEdited.value = !isEdited.value;
}

function updateCategory() {
  if (!newCategoryName.value) {
    return;
  }
  categoryStore.updateCategory(
    newCategoryName.value,
    category.alias,
    category.id,
  );
  toggleEdit();
}

function deleteCategory() {
  categoryStore.deleteCategory(category.id);
  router.replace({ name: 'main' });
}
</script>

<template>
  <div class="header__wrapper">
    <span v-if="!isEdited">{{ category.name }}</span>
    <div v-else class="input__edit">
      <InputString v-model="newCategoryName" />
      <ButtonIcon @click="updateCategory">
        <IconOk />
      </ButtonIcon>
    </div>
    <div class="header__button">
      <ButtonIcon v-if="!isEdited" @click="toggleEdit">
        <IconEdit />
      </ButtonIcon>
      <ButtonIcon @click="deleteCategory">
        <IconDelete />
      </ButtonIcon>
    </div>
  </div>
</template>

<style scoped>
.header__wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}
.header__button {
  display: flex;
  gap: 10px;
}

.input__edit {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
}
</style>
