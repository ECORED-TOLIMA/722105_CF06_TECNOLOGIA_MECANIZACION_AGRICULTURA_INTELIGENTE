<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    .row.justify-content-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/intro/img01.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        .cajon.cajon.color-secundario.p-4.mb-4
          p.mb-0 El mantenimiento de la maquinaria agrícola es fundamental para conservar los equipos en condiciones adecuadas de funcionamiento, prolongar su vida útil y favorecer el desarrollo eficiente de las actividades agropecuarias. Su ejecución requiere conocimientos técnicos, organización de los recursos y aplicación de procedimientos que respondan a las recomendaciones de los fabricantes y a la normativa vigente.
        p.mb-0(data-aos="fade-down") En este componente formativo se abordarán aspectos relacionados con la gestión ambiental, la clasificación, el manejo y la disposición de residuos generados durante las actividades de mantenimiento. También se estudiará la gestión del personal, considerando el trabajo en equipo, el liderazgo y la comunicación asertiva. De igual manera, se desarrollarán contenidos sobre la planeación y ejecución del mantenimiento, el uso de herramientas, insumos y repuestos, la consulta de manuales técnicos y la gestión de información e inventarios.
    .row.justify-content-center.align-items-center.mb-4
      .col.col-12.order-lg-2.order-2
        .cajon.cajon.c02.p-4
          p.mb-0 Finalmente, se estudiarán los procesos de evaluación del mantenimiento, la identificación y el análisis de fallas, la implementación de acciones correctivas y la elaboración de informes. Estos conocimientos permitirán fortalecer las capacidades para ejecutar, verificar y proponer mejoras en las actividades de mantenimiento de maquinaria agrícola, considerando criterios técnicos, ambientales y normativos.
    p.mb-4 Para complementar la comprensión de los temas abordados, se recomienda acceder al siguiente video.
    .row.justify-content-center.align-items-center           
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/FxAZ98I7OyQ?si=UkDqL1IPbkgQPatZ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
</template>
<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>
<style lang="sass"></style>
