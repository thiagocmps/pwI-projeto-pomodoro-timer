<template>
  <nav class="nav">
    <router-link to="/">Dashboard</router-link>
    <router-link to="/subjects">Matérias</router-link>
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #2c3e50;
  color: white;
}

.nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem;
  border-radius: 4px;
}

.nav a:hover {
  background: #34495e;
}
</style>
