<script setup lang="ts">

import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import axios, { type AxiosResponse } from 'axios';
import type { UserDetails } from '@/models';

const route = useRoute();

const user = ref<UserDetails>();
const error = ref(false);

onMounted(async () => {
  try {
    const response: AxiosResponse = await axios.get(`http://localhost:3000/user/${route.params.userId}`);
    user.value = response.data;
  } catch (e) {
    error.value = true;
  }
});

</script>

<template>
  <main>
    <button class="back" @click="$router.back()">Back</button>
    <h1>User Details</h1>

    <p v-if="error">Unable to load this user. They may not exist.</p>

    <dl v-else-if="user">
      <dt>Id</dt>
      <dd>{{ user.id }}</dd>

      <dt>Last Name</dt>
      <dd>{{ user.last_name }}</dd>

      <dt>First Name</dt>
      <dd>{{ user.first_name }}</dd>

      <dt>Email</dt>
      <dd>{{ user.email }}</dd>

      <dt>Favourites</dt>
      <dd>
        <ul v-if="user.favourites.length">
          <li v-for="favourite in user.favourites" :key="favourite">{{ favourite }}</li>
        </ul>
        <span v-else>None</span>
      </dd>
    </dl>

    <p v-else>Loading...</p>
  </main>
</template>

<style scoped>
  button.back {
    font-size: 1.4rem;
    padding: 0.4rem 0.8rem;
  }

  dt {
    font-weight: bold;
    margin-top: 1rem;
    font-size: 1.2rem;
  }

  dd {
    margin-left: 0;
    font-size: 1.4rem;
    color: var(--color-heading);
  }
</style>
