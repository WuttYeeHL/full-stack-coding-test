<script setup lang="ts">

import { onMounted, ref } from 'vue';
import axios, { type AxiosResponse } from 'axios';
import type { User } from '@/models';

const users = ref<User[]>();

onMounted(async () => {
  try {
    const response: AxiosResponse = await axios.get('http://localhost:3000/users');
    users.value = response.data;
  } catch (e) {
    users.value = [];
  }
});

</script>

<template>
  <main>
    <h1>Users</h1>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Last Name</th>
          <th>First Name</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.last_name }}</td>
          <td>{{ user.first_name }}</td>
          <td class="actions">
            <router-link :to="`/user/${user.id}`">
              <button>Details</button>
            </router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </main>
</template>

<style scoped>
  table {
    width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    padding: 0.5rem 1rem;
    vertical-align: middle;
  }

  thead tr th {
    text-align: left;
    font-weight: bold;
    font-size: 1.2rem;
  }

  tbody tr:nth-child(odd) {
    background-color: var(--color-border);
  }

  tbody td {
    font-size: 1.4rem;
    color: var(--color-heading);
  }

  td.actions {
    text-align: right;
  }

  td.actions button {
    font-size: 1.4rem;
    padding: 0.4rem 0.8rem;
  }
</style>
  