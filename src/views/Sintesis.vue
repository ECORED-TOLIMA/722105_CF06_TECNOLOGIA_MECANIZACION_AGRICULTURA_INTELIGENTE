<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p El componente formativo aborda la gestión ambiental y del personal, la organización y ejecución del mantenimiento de maquinaria agrícola, considerando la planeación de actividades, el uso de herramientas, insumos y repuestos, la consulta de manuales técnicos y la gestión de inventarios e información digital. Asimismo, desarrolla aspectos relacionados con la evaluación del mantenimiento, la identificación y el análisis de fallas, la implementación de acciones correctivas y la elaboración de informes, con el propósito de fortalecer el cumplimiento de los procedimientos técnicos, optimizar los recursos y promover el mejoramiento continuo de las actividades de mantenimiento.
    .row.justify-content-center
      .col-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg", alt="La síntesis presenta los cuatro ejes temáticos del mantenimiento de maquinaria agrícola: gestión ambiental, con énfasis en el manejo de residuos y los riesgos ambientales; gestión del personal; organización y ejecución del mantenimiento; y evaluación y mejora de los procesos, que incluye el análisis y corrección de fallas y la elaboración de informes.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis
</template>
<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>
<style lang="sass"></style>
