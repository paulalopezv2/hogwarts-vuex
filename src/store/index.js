import { createStore } from 'vuex'
import axios from 'axios'

const store = createStore({
  state() {
    return {
      personajes: [],
      favoritos: []
    }
  },

  mutations: {
    setPersonajes(state, lista) {
      state.personajes = lista
    },

    agregarFavorito(state, nombre) {
      const yaExiste = state.favoritos.includes(nombre)

      if (!yaExiste) {
        state.favoritos.push(nombre)
      }
    }
  },

  actions: {
    async cargarMagos({ commit }) {
      try {
        const response = await axios.get('https://hp-api.onrender.com/api/characters')
        commit('setPersonajes', response.data)
      } catch (error) {
        console.error('Error al cargar personajes:', error)
      }
    }
  },

  getters: {
    totalPersonajes(state) {
      return state.personajes.length
    }
  }
})

export default store