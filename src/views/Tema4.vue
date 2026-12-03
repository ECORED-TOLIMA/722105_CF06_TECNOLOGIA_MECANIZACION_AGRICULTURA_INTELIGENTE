<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Evaluación y mejora del mantenimiento de maquinaria agrícola
    .row.justify-content-center.mb-0
      .col.col-lg-5.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t4/img01.jpg', alt='')
      .col.col-lg-7.col-12.order-lg-1.order-2
        .cajon.cajon.color-secundario.p-4.mb-4
          p.mb-0 La evaluación y mejora del mantenimiento permiten determinar si las actividades realizadas cumplen los requerimientos técnicos y los objetivos establecidos. Este proceso facilita reconocer deficiencias, analizar las fallas presentadas y establecer medidas para mejorar el funcionamiento de la maquinaria y la calidad de las intervenciones.
        p.mb-0(data-aos="fade-down") En este apartado se abordarán los métodos de evaluación del mantenimiento, el análisis de fallas y sus causas, los procedimientos para corregirlas y la implementación de acciones correctivas. También se estudiará la elaboración de informes como herramienta para documentar los resultados y respaldar las decisiones de mejora.
    separador
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Evaluación del proceso de mantenimiento
    p.mb-4 La evaluación del proceso de mantenimiento consiste en revisar las actividades ejecutadas para determinar si se desarrollaron conforme a la planeación, los procedimientos técnicos, los manuales del fabricante y la normativa aplicable. Su finalidad es verificar el cumplimiento de los objetivos, identificar aspectos por mejorar y establecer oportunidades para optimizar las intervenciones.
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Para realizar esta evaluación se pueden considerar los siguientes criterios:
    .row.mb-0
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t4/img02.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Cumplimiento de la programación
              p Verificar si las actividades se realizaron en las fechas y tiempos establecidos.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t4/img03.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Calidad de las intervenciones
              p Comprobar que los trabajos se ejecutaron de acuerdo con los procedimientos y especificaciones técnicas.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t4/img04.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Disponibilidad de la maquinaria
              p Determinar si los equipos se encuentran en condiciones adecuadas para su funcionamiento.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t4/img05.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Uso de los recursos
              p Revisar la utilización de herramientas, insumos, repuestos y personal.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t4/img06.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Cumplimiento de los procedimientos
              p Verificar la aplicación de las instrucciones técnicas y las medidas establecidas.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t4/img07.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Registro de las actividades
              p Comprobar que las intervenciones y sus resultados estén debidamente documentados.
    p.mb-4 La evaluación puede apoyarse en diferentes métodos e indicadores que permiten obtener información sobre el desempeño de las actividades realizadas.
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 18.
          span Métodos e indicadores para evaluar el mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Método o indicador
                th(data-aos="fade-down")(style= "width: 70%") Descripción
            tbody
              tr
                td.td-c01(data-aos="fade-down") Listas de verificación
                td.td-c01(data-aos="fade-down") Permiten comprobar el cumplimiento de las actividades y los procedimientos establecidos.
              tr
                td(data-aos="fade-down") Inspecciones técnicas
                td(data-aos="fade-down") Facilitan la revisión de las condiciones de funcionamiento de la maquinaria y sus componentes.
              tr
                td.td-c01(data-aos="fade-down") Cumplimiento del mantenimiento programado
                td.td-c01(data-aos="fade-down") Determina la proporción de actividades realizadas frente a las que fueron programadas.
              tr
                td(data-aos="fade-down") Tiempo medio entre fallas (MTBF)
                td(data-aos="fade-down") Permite estimar el tiempo promedio de funcionamiento de un equipo entre fallas.
              tr
                td.td-c01(data-aos="fade-down") Tiempo medio de reparación (MTTR)
                td.td-c01(data-aos="fade-down") Permite calcular el tiempo promedio requerido para reparar una falla y restablecer el funcionamiento del equipo.
              tr
                td(data-aos="fade-down") Disponibilidad de la maquinaria
                td(data-aos="fade-down") Indica la proporción del tiempo en que el equipo se encuentra disponible para operar.
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t4/img08.svg', alt='')
      .col.col-lg-11.col-12.order-lg-1.order-2
        .cajon.cajon.c01.px-4.py-3
          p.mb-0(data-aos="fade-down") Estos indicadores proporcionan información para reconocer el comportamiento de la maquinaria y evaluar la efectividad de las actividades de mantenimiento. Su interpretación debe considerar las características del equipo, las condiciones de operación y los periodos analizados.
    p.mb-0 Los resultados de la evaluación permiten identificar incumplimientos, retrasos, fallas recurrentes y dificultades en la utilización de los recursos. Esta información constituye una base para analizar las causas de las situaciones encontradas y proponer medidas que contribuyan al mejoramiento del mantenimiento de maquinaria agrícola.
    separador
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Análisis de fallas y sus causas
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t4/img09.svg', alt='')
      .col.col-lg-11.col-12.order-lg-1.order-2
        .cajon.cajon.c02.px-4.py-2
          p.mb-0(data-aos="fade-down") El análisis de fallas consiste en estudiar las anomalías identificadas durante el funcionamiento o mantenimiento de la maquinaria agrícola, con el propósito de determinar por qué se presentan, qué componentes resultan afectados y cuáles son sus posibles consecuencias. Este proceso permite orientar las intervenciones y evitar que una misma falla se repita.
    p.mb-4 Las fallas pueden originarse por diferentes factores, relacionados con el desgaste de los componentes, las condiciones de operación, el mantenimiento inadecuado o el uso incorrecto de la maquinaria:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 19.
          span Causas frecuentes de fallas en la maquinaria agrícola
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Causa
                th(data-aos="fade-down")(style= "width: 40%") Descripción
                th(data-aos="fade-down")(style= "width: 40%") Ejemplo
            tbody
              tr
                td.td-c01(data-aos="fade-down") Desgaste de componentes
                td.td-c01(data-aos="fade-down") Deterioro progresivo de las piezas por el uso y el tiempo de funcionamiento.
                td.td-c01(data-aos="fade-down") Desgaste de rodamientos o correas.
              tr
                td(data-aos="fade-down") Lubricación inadecuada
                td(data-aos="fade-down") Uso de lubricantes incorrectos, cantidades insuficientes o intervalos de cambio inadecuados.
                td(data-aos="fade-down") Sobrecalentamiento y desgaste de componentes del motor.
              tr
                td.td-c01(data-aos="fade-down") Contaminación
                td.td-c01(data-aos="fade-down") Presencia de polvo, agua u otras partículas en los sistemas de la maquinaria.
                td.td-c01(data-aos="fade-down") Obstrucción de filtros o deterioro de componentes hidráulicos.
              tr
                td(data-aos="fade-down") Mantenimiento insuficiente
                td(data-aos="fade-down") Incumplimiento de las actividades de inspección, limpieza, ajuste o sustitución de componentes.
                td(data-aos="fade-down") Daños ocasionados por no cambiar oportunamente un filtro.
              tr
                td.td-c01(data-aos="fade-down") Operación inadecuada
                td.td-c01(data-aos="fade-down") Utilización de la maquinaria en condiciones diferentes a las recomendadas por el fabricante.
                td.td-c01(data-aos="fade-down") Sobrecarga del motor o de los sistemas de transmisión.
              tr
                td(data-aos="fade-down") Fallas de instalación o ajuste
                td(data-aos="fade-down") Montaje incorrecto o ajustes que no cumplen las especificaciones técnicas.
                td(data-aos="fade-down") Fugas por instalación inadecuada de sellos o conexiones.
    p.mb-4 Existen diferentes métodos que permiten organizar la información y reconocer los factores que originan una falla. Entre los más utilizados se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-down")
      .col-xl-3.col-lg-6.col-md-6.mb-4.mb-xl-0.d-flex
        .crd.crd--grayGrad.w-100
          .bottomHexagon.mb-4
            img(src="@/assets/curso/temas/t4/img10.svg", alt="").img70
          h4.text-center Método de los cinco porqués
          p.text-center.mb-0 Consiste en preguntar sucesivamente por qué ocurrió una falla hasta identificar una posible causa raíz.
      .col-xl-3.col-lg-6.col-md-6.mb-4.mb-xl-0.d-flex
        .crd.crd--grayGrad.w-100
          .bottomHexagon.mb-4
            img(src="@/assets/curso/temas/t4/img11.svg", alt="").img70
          h4.text-center Diagrama de Ishikawa
          p.text-center.mb-0 Organiza las posibles causas de un problema en categorías para facilitar su análisis.
      .col-xl-3.col-lg-6.col-md-6.mb-4.mb-xl-0.d-flex
        .crd.crd--grayGrad.w-100
          .bottomHexagon.mb-4
            img(src="@/assets/curso/temas/t4/img12.svg", alt="").img70
          h4.text-center Análisis de causa raíz
          p.text-center.mb-0 Permite investigar los factores que originaron una falla y determinar qué condiciones deben modificarse para evitar su repetición.
      .col-xl-3.col-lg-6.col-md-6.mb-4.mb-xl-0.d-flex
        .crd.crd--grayGrad.w-100
          .bottomHexagon.mb-4
            img(src="@/assets/curso/temas/t4/img13.svg", alt="").img70
          h4.text-center Revisión de antecedentes
          p.text-center.mb-0 Utiliza los registros de mantenimiento, inspecciones y reparaciones anteriores para identificar fallas recurrentes.
    .row.justify-content-center.mb-4
      .col-lg-6.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Para analizar una falla se pueden seguir estas acciones:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t4/img14.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img15.svg", alt="").img100.m-auto
                  h4.text-center Describir la falla
                  p.text-center Registrar la anomalía, el componente afectado y las condiciones en que se presenta.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img16.svg", alt="").img100.m-auto
                  h4.text-center Recopilar información
                  p.text-center Consultar los manuales técnicos, los registros de mantenimiento y los resultados de las inspecciones.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img17.svg", alt="").img100.m-auto
                  h4.text-center Identificar posibles causas
                  p.text-center Reconocer los factores que pudieron originar la falla.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img18.svg", alt="").img100.m-auto
                  h4.text-center Analizar las causas
                  p.text-center Utilizar métodos como los cinco porqués o el diagrama de Ishikawa para profundizar en el problema.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img19.svg", alt="").img100.m-auto
                  h4.text-center Determinar la causa principal
                  p.text-center Establecer, con base en las evidencias disponibles, el origen más probable de la falla.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img20.svg", alt="").img100.m-auto
                  h4.text-center Documentar los resultados
                  p.text-center Registrar los hallazgos para orientar la corrección y prevenir nuevas ocurrencias.
    p.mb-0 El análisis de fallas permite pasar de la identificación de una anomalía a la comprensión de sus causas. Los resultados obtenidos sirven de fundamento para definir las intervenciones necesarias y establecer acciones que contribuyan a mejorar el mantenimiento de la maquinaria agrícola.
    separador
    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.3 Corrección de fallas en la maquinaria agrícola
    .row.justify-content-center.mb-4
      .col.col-lg-6.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t4/img21.jpg', alt='')
      .col.col-lg-6.col-12.order-lg-1.order-2
        .cajon.cajon.c02.color-primario.p-4.mb-4
          p.mb-0 La corrección de fallas comprende las actividades técnicas que se realizan para solucionar las anomalías identificadas en la maquinaria agrícola y recuperar las condiciones adecuadas de funcionamiento. Estas intervenciones se determinan a partir de los resultados de las inspecciones y del análisis de las causas, considerando los procedimientos y las especificaciones del fabricante.
        p.mb-0(data-aos="fade-down") Las acciones de corrección dependen del tipo de falla, el componente afectado y el estado de la maquinaria. Entre las más frecuentes se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 20.
          span Tipos de fallas
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Tipo de falla
                th(data-aos="fade-down")(style= "width: 40%") Acción de corrección
                th(data-aos="fade-down")(style= "width: 40%") Ejemplo
            tbody
              tr
                td.td-c01(data-aos="fade-down") Fugas de fluidos
                td.td-c01(data-aos="fade-down") Ajustar conexiones o sustituir sellos, empaques y mangueras deterioradas.
                td.td-c01(data-aos="fade-down") Reemplazar una manguera hidráulica con fugas.
              tr
                td(data-aos="fade-down") Desgaste de componentes
                td(data-aos="fade-down") Sustituir las piezas que han superado sus condiciones de servicio.
                td(data-aos="fade-down") Cambiar una correa de transmisión desgastada.
              tr
                td.td-c01(data-aos="fade-down") Problemas de lubricación
                td.td-c01(data-aos="fade-down") Revisar los niveles, corregir fugas y utilizar el lubricante especificado.
                td.td-c01(data-aos="fade-down") Restablecer el nivel de aceite del motor.
              tr
                td(data-aos="fade-down") Sobrecalentamiento
                td(data-aos="fade-down") Revisar el sistema de refrigeración, limpiar sus componentes y sustituir los elementos defectuosos.
                td(data-aos="fade-down") Cambiar un termostato que no funciona correctamente.
              tr
                td.td-c01(data-aos="fade-down") Fallas eléctricas
                td.td-c01(data-aos="fade-down") Revisar conexiones, fusibles, sensores y circuitos; reparar o sustituir los elementos afectados.
                td.td-c01(data-aos="fade-down") Reemplazar un fusible dañado.
              tr
                td(data-aos="fade-down") Obstrucción de filtros
                td(data-aos="fade-down") Limpiar o sustituir los elementos filtrantes según las recomendaciones del fabricante.
                td(data-aos="fade-down") Cambiar el filtro de combustible obstruido.
    p.mb-4 La corrección de una falla debe realizarse de manera organizada, teniendo en cuenta los resultados del diagnóstico y las condiciones técnicas de la maquinaria. De forma general, comprende las siguientes actividades:
    .row.justify-content-center.mb-0
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4.h-100
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t4/img22.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Confirmar la falla
              p.mb-0(data-aos="fade-down") Verificar la anomalía y determinar el componente afectado.
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4.h-100
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t4/img23.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Consultar la documentación técnica
              p.mb-0(data-aos="fade-down") Revisar los procedimientos y especificaciones del fabricante.
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4.h-100
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t4/img24.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Reparar los recursos
              p.mb-0(data-aos="fade-down") Disponer de herramientas, insumos y repuestos necesarios para la intervención.
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4.h-100
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t4/img25.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Realizar la corrección
              p.mb-0(data-aos="fade-down") Ejecutar la reparación, el ajuste o la sustitución del componente afectado.
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4.h-100
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t4/img26.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Verificar el funcionamiento
              p.mb-0(data-aos="fade-down") Efectuar las inspecciones y pruebas técnicas correspondientes para comprobar los resultados.
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4.h-100
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t4/img27.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Registrar la intervención
              p.mb-0(data-aos="fade-down") Documentar la falla, las actividades realizadas, los componentes sustituidos y los resultados obtenidos.
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.c03.p-4
          p.mb-0(data-aos="fade-down") Una vez realizada la intervención, es necesario comprobar que la falla haya sido solucionada y que la maquinaria funcione de acuerdo con las especificaciones técnicas. Esta verificación puede incluir inspecciones visuales, mediciones, pruebas de funcionamiento y revisión de los sistemas intervenidos.
    .row.justify-content-center.mb-0
      .col.col-lg-6.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t4/img28.jpg', alt='')
      .col.col-lg-6.col-12.order-lg-1.order-2
        p.mb-3(data-aos="fade-down") Si la anomalía continúa presentándose, se requiere revisar nuevamente el diagnóstico y las acciones ejecutadas para identificar posibles causas que no hayan sido consideradas.
        .cajon.cajon.c02.color-primario.p-4.mb-0
          p.mb-0 La corrección de fallas permite recuperar las condiciones de funcionamiento de la maquinaria agrícola y reducir las interrupciones de las actividades productivas. Además, los resultados de cada intervención proporcionan información para evaluar la efectividad del mantenimiento y establecer medidas que eviten la repetición de las anomalías.
    separador
    #t_4_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.4 Procedimientos para la implementación de acciones correctivas
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.color-secundario.p-4.mb-0
          p.mb-0 Las acciones correctivas son medidas que se establecen para eliminar las causas de las fallas o incumplimientos identificados durante la evaluación del mantenimiento de maquinaria agrícola. Su finalidad es evitar que estas situaciones se repitan y mejorar las condiciones de funcionamiento de los equipos y la calidad de las intervenciones.
    p.mb-4 La implementación de estas acciones requiere analizar los resultados de la verificación, determinar las causas de las situaciones encontradas y establecer medidas que permitan solucionarlas. Para ello, se pueden seguir las siguientes etapas:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t4/img29.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img30.svg", alt="").img100.m-auto
                  h4.text-center Identificar el problema
                  p.text-center Reconocer la falla, el incumplimiento o la desviación detectada durante la evaluación del mantenimiento.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img31.svg", alt="").img100.m-auto
                  h4.text-center Analizar las causas
                  p.text-center Estudiar los factores que originaron la situación, utilizando herramientas como los cinco porqués o el diagrama de Ishikawa.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img32.svg", alt="").img100.m-auto
                  h4.text-center Definir la acción correctiva
                  p.text-center Establecer las medidas necesarias para eliminar la causa identificada y evitar que el problema vuelva a presentarse.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img33.svg", alt="").img100.m-auto
                  h4.text-center Asignar responsables y recursos
                  p.text-center Determinar quién ejecutará la acción, qué herramientas, insumos y repuestos se requieren y cuánto tiempo se necesita.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img34.svg", alt="").img100.m-auto
                  h4.text-center Implementar la acción
                  p.text-center Desarrollar las actividades establecidas conforme a los procedimientos técnicos y las recomendaciones del fabricante.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img35.svg", alt="").img100.m-auto
                  h4.text-center Verificar los resultados
                  p.text-center Comprobar si la acción implementada solucionó el problema y si se eliminó o redujo la causa identificada.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t4/img35.svg", alt="").img100.m-auto
                  h4.text-center Documentar y realizar seguimiento
                  p.text-center Registrar las actividades, los resultados y las evidencias, y comprobar que la situación no vuelva a presentarse.
    p.mb-4 Para controlar la implementación de las acciones correctivas se pueden utilizar registros que permitan documentar el problema identificado, sus causas, las medidas establecidas, los responsables y los resultados obtenidos.
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 21.
          span Seguimiento de las acciones correctivas
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Elemento
                th(data-aos="fade-down")(style= "width: 70%") Información que se debe registrar
            tbody
              tr
                td.td-c01(data-aos="fade-down") Problema identificado
                td.td-c01(data-aos="fade-down") Descripción de la falla o incumplimiento.
              tr
                td(data-aos="fade-down") Causa identificada
                td(data-aos="fade-down") Factor que originó la situación.
              tr
                td.td-c01(data-aos="fade-down") Acción correctiva
                td.td-c01(data-aos="fade-down") Medida definida para eliminar la causa.
              tr
                td(data-aos="fade-down") Responsable
                td(data-aos="fade-down") Persona encargada de implementar la acción.
              tr
                td.td-c01(data-aos="fade-down") Recursos
                td.td-c01(data-aos="fade-down") Herramientas, insumos, repuestos y demás elementos requeridos.
              tr
                td(data-aos="fade-down") Fecha de ejecución
                td(data-aos="fade-down") Momento previsto o real de implementación.
              tr
                td.td-c01(data-aos="fade-down") Resultado de la verificación
                td.td-c01(data-aos="fade-down") Evidencias del cumplimiento y efectividad de la acción.
              tr
                td(data-aos="fade-down") Estado
                td(data-aos="fade-down") Pendiente, en ejecución, implementada o cerrada.
    p.mb-0 La implementación y el seguimiento de las acciones correctivas permiten atender las causas de los problemas identificados, evitar su repetición y fortalecer el proceso de mantenimiento. Además, proporcionan información para evaluar los resultados y orientar las decisiones de mejoramiento de la maquinaria agrícola.
    separador
    #t_4_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.5 Elaboración de informes de mantenimiento
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-lg-7.col-12.order-lg-2.order-2
        .cajon.c01.px-4.py-3.h-100.w-100
          p.mb-4 Los informes de mantenimiento son documentos que registran y comunican las actividades realizadas durante las intervenciones de maquinaria agrícola, los resultados obtenidos y las condiciones en que se encuentra el equipo. Su finalidad es proporcionar información organizada que permita hacer seguimiento a los trabajos, evaluar su cumplimiento y respaldar las decisiones relacionadas con el mantenimiento.
          .row.mb-0
            .col-lg-2.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t4/img38.svg', alt='')
            .col.col-10
              p.mb-0(data-aos="fade-down") La elaboración de estos informes requiere recopilar y organizar los datos obtenidos durante las actividades de inspección, mantenimiento, verificación y corrección de fallas.
      .col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-4
        figure
          img(src='@/assets/curso/temas/t4/img37.jpg', alt='')
    p.mb-4 Un informe debe presentar información clara, precisa y organizada. Aunque su estructura puede variar según los procedimientos de cada organización, generalmente contiene los siguientes elementos:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 22.
          span Estructura de un informe de mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Elemento
                th(data-aos="fade-down")(style= "width: 70%") Información que contiene
            tbody
              tr
                td.td-c01(data-aos="fade-down") Datos de identificación
                td.td-c01(data-aos="fade-down") Nombre de la organización, fecha del informe y responsable de su elaboración.
              tr
                td(data-aos="fade-down") Identificación de la maquinaria
                td(data-aos="fade-down") Tipo de equipo, marca, modelo, número de serie y ubicación.
              tr
                td.td-c01(data-aos="fade-down") Motivo de la intervención
                td.td-c01(data-aos="fade-down") Descripción de la necesidad de mantenimiento o de la falla identificada.
              tr
                td(data-aos="fade-down") Actividades realizadas
                td(data-aos="fade-down") Descripción de las inspecciones, ajustes, reparaciones y sustituciones efectuadas.
              tr
                td.td-c01(data-aos="fade-down") Recursos utilizados
                td.td-c01(data-aos="fade-down") Herramientas, insumos y repuestos empleados durante la intervención.
              tr
                td(data-aos="fade-down") Resultados obtenidos
                td(data-aos="fade-down") Condiciones del equipo después del mantenimiento y resultados de las pruebas realizadas.
              tr
                td.td-c01(data-aos="fade-down") Novedades y recomendaciones
                td.td-c01(data-aos="fade-down") Situaciones identificadas, trabajos pendientes y recomendaciones técnicas.
              tr
                td(data-aos="fade-down") Responsable y aprobación
                td(data-aos="fade-down") Nombre y firma de las personas responsables de la intervención y su verificación.
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Para elaborar un informe de mantenimiento se pueden seguir las siguientes etapas:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t4/img39.svg' alt='AvatarTop')
          h4.text-center Recopilar la información
          p.text-center Reunir los registros, órdenes de trabajo, listas de verificación y datos obtenidos durante la intervención.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t4/img40.svg' alt='AvatarTop')
          h4.text-center Identificar la maquinaria
          p.text-center Registrar los datos que permitan reconocer el equipo intervenido.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t4/img41.svg' alt='AvatarTop')
          h4.text-center Describir las actividades
          p.text-center Documentar los trabajos realizados y los procedimientos aplicados.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t4/img42.svg' alt='AvatarTop')
          h4.text-center Relacionar los recursos utilizados
          p.text-center Especificar las herramientas, los insumos y los repuestos empleados.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t4/img43.svg' alt='AvatarTop')
          h4.text-center Registrar los resultados
          p.text-center Consignar las condiciones del equipo después de la intervención y las pruebas efectuadas.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t4/img44.svg' alt='AvatarTop')
          h4.text-center Establecer recomendaciones
          p.text-center Indicar las necesidades de seguimiento, los trabajos pendientes o las próximas actividades de mantenimiento.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t4/img45.svg' alt='AvatarTop')
          h4.text-center Revisar y validar el informe
          p.text-center Comprobar que la información esté completa, sea coherente y corresponda a las actividades ejecutadas.
    p.mb-4 Los informes pueden elaborarse mediante diferentes herramientas digitales, de acuerdo con los recursos disponibles y los procedimientos de la organización:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .tarjeta--container.row
          .col-xl.col-lg-6.tarjeta.tarjeta.c03.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t4/img46.svg', alt='')(style="width: 90%")
            h4.text-center Microsoft Word
            br
            p Permite redactar informes, incorporar tablas, fotografías y organizar la información técnica.
          .col-xl.col-lg-6.tarjeta.tarjeta.c01.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t4/img47.svg', alt='')(style="width: 90%")
            h4.text-center Microsoft Excel
            br
            p Facilita registrar actividades, controlar datos y presentar resultados mediante tablas y gráficos.
          .col-xl.col-lg-6.tarjeta.tarjeta.c02.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t4/img48.svg', alt='')(style="width: 90%")
            h4.text-center Google Docs 
            br
            p Permite elaborar documentos en línea y facilitar su revisión y trabajo colaborativo.
          .col-xl.col-lg-6.tarjeta.tarjeta.c04.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t4/img49.svg', alt='')(style="width: 90%")
            h4.text-center Google Sheets
            br
            p Permite organizar registros y consolidar información sobre las intervenciones realizadas.
          .col-xl.col-lg-6.tarjeta.tarjeta.c05.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t4/img50.svg', alt='')(style="width: 90%")
            h4.text-center Sistemas de gestión de mantenimiento
            p Algunas aplicaciones especializadas permiten generar informes a partir de las órdenes de trabajo, los registros de equipos y las actividades ejecutadas.
    .row.justify-content-center.mb-4
      .cajon.c02.px-4.py-4.h-100.w-100.d-flex.align-items-center
        .row.justify-content-center.align-items-center
          p Para garantizar la calidad de la información, se recomienda:
          .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
            figure
              img(src='@/assets/curso/temas/t4/img51.svg', alt='')
          .col.col-lg-8.col-12.order-lg-1.order-2
            .tarjeta.tarjeta--blanca.p-4
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Utilizar un lenguaje técnico, claro y preciso.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Registrar información verificable y evitar datos sin confirmar.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Incluir fotografías o evidencias cuando aporten información relevante.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Identificar correctamente la maquinaria y los componentes intervenidos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Registrar las fechas, los responsables y los recursos utilizados.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Evitar omitir novedades o trabajos que hayan quedado pendientes.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Conservar los informes en los medios físicos o digitales establecidos por la organización.
    p.mb-0 Los informes de mantenimiento constituyen un soporte para la gestión de la maquinaria agrícola, ya que permiten documentar las intervenciones, consultar los antecedentes de los equipos y evaluar los resultados obtenidos. Además, proporcionan información para identificar necesidades de mantenimiento, proponer acciones correctivas y fortalecer el mejoramiento continuo de los procesos.
</template>
<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>
<style lang="sass"></style>
