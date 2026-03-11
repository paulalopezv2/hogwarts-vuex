<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const personajes = computed(() => store.state.personajes)
const favoritos = computed(() => store.state.favoritos)
const totalPersonajes = computed(() => store.getters.totalPersonajes)

const llamarEstudiantes = () => {
  store.dispatch('cargarMagos')
}

const guardarFavorito = (nombre) => {
  store.commit('agregarFavorito', nombre)
}
</script>

<template>
  <div class="hogwarts-container">
    <h1>✨ Lista de Estudiantes de Hogwarts</h1>
    <p class="subtitulo">
      Registro mágico de personajes usando Vuex
    </p>

    <div class="botonera">
      <button @click="llamarEstudiantes">Llamar Estudiantes</button>
    </div>

    <section class="resumen">
      <h2>📚 Sala Común</h2>
      <p><strong>Total de personajes:</strong> {{ totalPersonajes }}</p>

      <div v-if="favoritos.length > 0">
        <h3>⭐ Favoritos</h3>
        <ul>
          <li v-for="(favorito, index) in favoritos" :key="index">
            {{ favorito }}
          </li>
        </ul>
      </div>

      <p v-else class="vacio">Aún no tienes amigos favoritos.</p>
    </section>

    <section class="grid-personajes">
      <article
        class="card"
        v-for="personaje in personajes"
        :key="personaje.id || personaje.name"
      >
        <img
          :src="personaje.image || 'https://via.placeholder.com/200x250?text=Sin+Imagen'"
          :alt="personaje.name"
        />

        <h3>{{ personaje.name }}</h3>
        <p><strong>Casa:</strong> {{ personaje.house || 'Sin casa' }}</p>

        <button @click="guardarFavorito(personaje.name)">
          ★ Favorito
        </button>
      </article>
    </section>
  </div>
</template>

<style scoped>
.hogwarts-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  text-align: center;
  margin-bottom: 0.5rem;
  color: #5b2a86;
}

.subtitulo {
  text-align: center;
  color: #555;
  margin-bottom: 2rem;
}

.botonera {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.botonera button {
  background-color: #5b2a86;
  color: white;
  border: none;
  padding: 0.9rem 1.4rem;
  border-radius: 12px;
  cursor: pointer;
  font-size: 1rem;
}

.botonera button:hover {
  background-color: #7b3db1;
}

.resumen {
  background: #fff8fd;
  border: 2px solid #edd9ff;
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.resumen h2 {
  margin-bottom: 1rem;
  color: #5b2a86;
}

.resumen h3 {
  margin-top: 1rem;
  color: #7b3db1;
}

.resumen ul {
  padding-left: 1.2rem;
}

.vacio {
  color: #777;
  font-style: italic;
}

.grid-personajes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.card {
  background: white;
  border-radius: 18px;
  padding: 1rem;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.card img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 14px;
  margin-bottom: 1rem;
}

.card h3 {
  color: #5b2a86;
  margin-bottom: 0.5rem;
}

.card p {
  color: #555;
  margin-bottom: 1rem;
}

.card button {
  background-color: #f7c948;
  color: #3d2c00;
  border: none;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
}

.card button:hover {
  background-color: #ffd86a;
}
</style>