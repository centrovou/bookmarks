<script setup>
import { ref } from 'vue';
import ButtonIcon from './ButtonIcon.vue';
import IconAddBig from '../icons/iconAddBig.vue';
import InputString from './InputString.vue';
import IconOk from '../icons/IconOk.vue';
import { useBookmarksStore } from '../stores/bookmark.store';

const { category_id } = defineProps({ category_id: Number });

const isEdited = ref(false);
const newUrl = ref('');
const bookMarkStore = useBookmarksStore();
function toggleIsEdited() {
  isEdited.value = !isEdited.value;
}

function addBookMark() {
  if (!newUrl) {
    return;
  }
  bookMarkStore.addBookMark(newUrl.value, category_id);
  newUrl.value = '';
  isEdited.value = false;
}
</script>

<template>
  <div class="bookmarks__add">
    <ButtonIcon :size="48" v-if="!isEdited" @click="toggleIsEdited">
      <IconAddBig />
    </ButtonIcon>
    <div v-else class="book__form">
      <InputString v-model="newUrl" />
      <ButtonIcon @click="addBookMark">
        <IconOk />
      </ButtonIcon>
    </div>
  </div>
</template>

<style scoped>
.bookmarks__add {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 30px;
  border: 1px dashed #ffffff;
  box-shadow: 0 5px 10px 0 rgba(245, 245, 247, 0.1);
  height: 365px;
}

.book__form {
  display: flex;
  gap: 8px;
}
</style>
