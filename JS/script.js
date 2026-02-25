const app = Vue.createApp({
  data() {
    return {
      habilidades: [
        { id: 1, nombre: 'Vuelo', icono: '🕊️', activo: false },
        { id: 2, nombre: 'Fuerza', icono: '💪', activo: false },
        { id: 3, nombre: 'Teletransportación', icono: '✨', activo: false },
        { id: 4, nombre: 'Invisibilidad', icono: '👻', activo: false },
        { id: 5, nombre: 'Velocidad', icono: '⚡', activo: false }
      ]
    };
  },

  computed: {
    totalActivos() {
      return this.habilidades.filter(h => h.activo).length;
    }
  },

  methods: {
    activarPoder(habilidad) {
      habilidad.activo = !habilidad.activo;

      if (habilidad.activo) {
        alert("¡Poder de " + habilidad.nombre + " activado!");
      } else {
        alert("Poder de " + habilidad.nombre + " desactivado.");
      }
    }
  }
});

app.mount('#app');