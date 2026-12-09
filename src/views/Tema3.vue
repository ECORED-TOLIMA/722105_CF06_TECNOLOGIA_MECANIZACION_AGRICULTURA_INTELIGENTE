<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Organización y ejecución del mantenimiento de maquinaria agrícola
    .bloque-texto-g.bl01.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img01.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La organización y ejecución del mantenimiento de maquinaria agrícola requieren la coordinación de actividades, recursos, herramientas, insumos y personal, con el propósito de conservar los equipos en condiciones adecuadas de funcionamiento. Para lograrlo, es necesario establecer procedimientos que orienten las labores de mantenimiento, desde la identificación de las necesidades del equipo hasta la verificación de los trabajos realizados.
    .row.justify-content-center.mb-4
      .col.col-lg-10.col-12
        .cajon.cajon.c02.color-primario.p-4.mb-0
          p.mb-0 En este apartado se abordarán los elementos que intervienen en el proceso de mantenimiento, la planeación y ejecución de las actividades, y la selección y utilización de herramientas, insumos y repuestos. También se estudiará la importancia de consultar los manuales técnicos, gestionar la información y documentación, controlar los inventarios y organizar los archivos digitales.
    p.mb-0 Estos conocimientos permitirán comprender cómo se estructura y desarrolla el mantenimiento de maquinaria agrícola, favoreciendo el uso adecuado de los recursos, el seguimiento de las actividades y el cumplimiento de las especificaciones técnicas establecidas por los fabricantes.
    separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Proceso de mantenimiento
    .row.justify-content-center.mb-4
      .col.col-lg-5.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img02.jpg', alt='')
      .col.col-lg-7.col-12.order-lg-1.order-2
        .cajon.cajon.color-secundario.px-4.py-3.mb-4
          p.mb-0 El proceso de mantenimiento comprende el conjunto de actividades organizadas que se realizan para conservar o recuperar las condiciones de funcionamiento de la maquinaria agrícola. Su desarrollo requiere identificar las necesidades del equipo, establecer las tareas que deben ejecutarse, disponer de los recursos necesarios y verificar que los trabajos se hayan realizado conforme a los procedimientos técnicos.
        p.mb-0(data-aos="fade-down") Este proceso permite organizar las intervenciones de mantenimiento y establecer un seguimiento de las condiciones de la maquinaria. Aunque las actividades pueden variar según el tipo de equipo, su estado y las recomendaciones del fabricante, generalmente comprenden las siguientes etapas:
    .tarjeta.tarjeta--bg05.p-md-5.p-4.mb-4(data-aos="flip-down")
      .tarjeta.tarjeta--blanca.p-4.p-md-5
        PasosB.color-acento-botones 
          .row.justify-content-center.p-4(titulo="")
            .col-lg-6.mb-4.mb-md-0.order-lg-2.order-2
              h4 Identificación de las necesidades de mantenimiento
              p.mb-0 Consiste en reconocer las condiciones del equipo y determinar si requiere actividades de mantenimiento. Para ello, se consideran aspectos como las horas de funcionamiento, los registros de intervenciones anteriores, las inspecciones realizadas, las indicaciones del fabricante y los síntomas de posibles fallas.
            .col-lg-6.order-lg-1.order-1.mb-lg-0.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img03.jpg', alt='')
          .row.justify-content-center.p-4(titulo="")
            .col-lg-6.mb-4.mb-md-0.order-lg-2.order-2
              h4 Planeación de las actividades
              p.mb-0 Una vez identificadas las necesidades, se determinan las actividades que deben realizarse, los responsables, los tiempos estimados y los recursos requeridos. Esta etapa permite organizar el trabajo y evitar interrupciones innecesarias durante su ejecución.
            .col-lg-6.order-lg-1.order-1.mb-lg-0.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img04.jpg', alt='')
          .row.justify-content-center.p-4(titulo="")
            .col-lg-6.mb-4.mb-md-0.order-lg-2.order-2
              h4 Preparación de los recursos
              p.mb-0 Comprende la disposición de herramientas, equipos, insumos, repuestos, manuales técnicos y demás elementos necesarios para desarrollar las actividades. También implica verificar que los recursos se encuentren disponibles y en condiciones adecuadas de uso.
            .col-lg-6.order-lg-1.order-1.mb-lg-0.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img05.jpg', alt='')
          .row.justify-content-center.p-4(titulo="")
            .col-lg-6.mb-4.mb-md-0.order-lg-2.order-2
              h4 Ejecución del mantenimiento
              p.mb-0 Consiste en desarrollar las actividades programadas de acuerdo con los procedimientos técnicos y las recomendaciones del fabricante. Según el tipo de intervención, pueden realizarse operaciones de inspección, limpieza, lubricación, ajuste, sustitución de componentes y reparación.
            .col-lg-6.order-lg-1.order-1.mb-lg-0.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img06.jpg', alt='')
          .row.justify-content-center.p-4(titulo="")
            .col-lg-6.mb-4.mb-md-0.order-lg-2.order-2
              h4 Verificación del trabajo realizado
              p.mb-0 Después de ejecutar las actividades, se comprueba que los trabajos se hayan desarrollado correctamente y que la maquinaria cumpla las condiciones técnicas requeridas. Esta verificación puede incluir inspecciones, pruebas de funcionamiento y revisión de los componentes intervenidos.
            .col-lg-6.order-lg-1.order-1.mb-lg-0.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img07.jpg', alt='')
          .row.justify-content-center.p-4(titulo="")
            .col-lg-6.mb-4.mb-md-0.order-lg-2.order-2
              h4 Registro y documentación
              p.mb-0 Consiste en documentar las actividades realizadas, los recursos utilizados, los componentes intervenidos, las novedades identificadas y los resultados de la verificación. Estos registros permiten mantener el historial de mantenimiento y respaldar las decisiones posteriores.
            .col-lg-6.order-lg-1.order-1.mb-lg-0.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img08.jpg', alt='')
          .row.justify-content-center.p-4(titulo="")
            .col-lg-6.mb-4.mb-md-0.order-lg-2.order-2
              h4 Seguimiento
              p.mb-0 Comprende la revisión de los resultados del mantenimiento y el seguimiento de las condiciones de funcionamiento de la maquinaria. La información recopilada permite identificar necesidades futuras, programar nuevas intervenciones y establecer oportunidades de mejora.
            .col-lg-6.order-lg-1.order-1.mb-lg-0.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img09.jpg', alt='')
    .row.justify-content-center.mb-4
      .cajon.c02.px-4.py-4.h-100.w-100.d-flex.align-items-center
        .row.justify-content-center.align-items-center
          p El desarrollo organizado de este proceso contribuye a:
          .col.col-lg-5.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
            figure
              img(src='@/assets/curso/temas/t3/img10.svg', alt='')
          .col.col-lg-7.col-12.order-lg-1.order-2
            .tarjeta.tarjeta--blanca.p-4
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Conservar la maquinaria en condiciones adecuadas de funcionamiento.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Reducir la probabilidad de fallas y paradas imprevistas.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Aprovechar adecuadamente las herramientas, los insumos y los repuestos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Organizar las responsabilidades y los tiempos de trabajo.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Mantener registros que faciliten el seguimiento de las intervenciones.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Verificar la calidad de las actividades realizadas.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Proporcionar información para la evaluación y mejora del mantenimiento.
    p.mb-0 En consecuencia, el proceso de mantenimiento debe desarrollarse de manera sistemática, teniendo en cuenta las características de cada equipo, las recomendaciones del fabricante y las condiciones de operación. La información obtenida en cada etapa constituye un soporte para planear las siguientes intervenciones y fortalecer la gestión del mantenimiento de maquinaria agrícola.
    separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Planeación y ejecución de las actividades de mantenimiento
    .row.justify-content-center.mb-4
      .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img11.jpg', alt='')
      .col.col-lg-7.col-12.order-lg-2.order-2
        p.mb-4 La planeación y ejecución de las actividades de mantenimiento permiten organizar las intervenciones que requiere la maquinaria agrícola, establecer los recursos necesarios y definir las condiciones para desarrollar cada tarea. Una adecuada planificación facilita el cumplimiento de los procedimientos técnicos, optimiza el tiempo de trabajo y contribuye a conservar los equipos en condiciones apropiadas de funcionamiento.
        .cajon.cajon.color-secundario.px-4.py-3.mb-4
          p.mb-0 La planeación debe considerar las características de la maquinaria, las recomendaciones del fabricante, las condiciones de operación, los antecedentes de mantenimiento y las necesidades identificadas durante las inspecciones. A partir de esta información se determinan las actividades que deben realizarse y se organizan los recursos para su ejecución.
        p.mb-0(data-aos="fade-down") Para organizar las actividades de mantenimiento es necesario tener en cuenta los siguientes aspectos:
    .row.mb-0
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img12.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Identificación de la maquinaria
              p Reconocer el tipo de equipo, marca, modelo, número de identificación y características técnicas.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img13.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Estado del equipo
              p Determinar las condiciones de funcionamiento mediante inspecciones, registros y reportes de novedades.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img14.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Tipo de mantenimiento
              p Establecer si la intervención corresponde a mantenimiento preventivo, correctivo o predictivo, según las necesidades del equipo y las estrategias definidas.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img15.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Actividades requeridas
              p Especificar las operaciones que deben realizarse, de acuerdo con los procedimientos técnicos y las recomendaciones del fabricante.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img16.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Recursos necesarios
              p Identificar las herramientas, los insumos, los repuestos y los equipos requeridos.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img17.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Personal responsable
              p Asignar las actividades de acuerdo con las funciones, los conocimientos y las competencias del personal.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img18.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Tiempo de ejecución
              p Establecer la duración estimada y programar las intervenciones considerando la disponibilidad de la maquinaria.
      .col-lg-6
        .tarjeta-avatar-b.mb-4
          .tarjeta-avatar-b__img
            img(src='@/assets/curso/temas/t3/img19.svg' alt='AvatarTop')
          .tarjeta.tarjeta.c03
            .p-4
              h4 Documentación técnica
              p Disponer de los manuales, formatos, órdenes de trabajo y registros necesarios para orientar y documentar las actividades.
    p.mb-4 La programación permite establecer cuándo se realizarán las intervenciones y cómo se distribuirán las tareas y los recursos. Para ello, se pueden utilizar cronogramas, calendarios de mantenimiento y órdenes de trabajo.
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Entre los elementos que debe contener una programación se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 9.
          span Programación y ejecución de las actividades de mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Elemento
                th(data-aos="fade-down")(style= "width: 70%") Descripción
            tbody
              tr
                td.td-c01(data-aos="fade-down") Equipo
                td.td-c01(data-aos="fade-down") Identificación de la maquinaria que requiere mantenimiento.
              tr
                td(data-aos="fade-down") Actividad
                td(data-aos="fade-down") Descripción de la tarea que se debe realizar.
              tr
                td.td-c01(data-aos="fade-down") Frecuencia o fecha
                td.td-c01(data-aos="fade-down") Periodicidad o momento previsto para ejecutar la intervención.
              tr
                td(data-aos="fade-down") Responsable
                td(data-aos="fade-down") Persona encargada de desarrollar o supervisar la actividad.
              tr
                td.td-c01(data-aos="fade-down") Recursos
                td.td-c01(data-aos="fade-down") Herramientas, insumos y repuestos necesarios.
              tr
                td(data-aos="fade-down") Tiempo estimado
                td(data-aos="fade-down") Duración prevista para realizar el trabajo.
              tr
                td.td-c01(data-aos="fade-down") Estado de la actividad
                td.td-c01(data-aos="fade-down") Indicación de si está pendiente, en ejecución o finalizada.
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img20.svg', alt='')
      .col.col-lg-11.col-12.order-lg-2.order-2
        .cajon.cajon.c01.px-4.py-3
          p.mb-0(data-aos="fade-down") La programación debe actualizarse cuando se presenten cambios en las condiciones de funcionamiento de la maquinaria, retrasos en la disponibilidad de recursos o necesidades de mantenimiento no previstas.
    p.mb-4 Una vez establecidas las actividades y organizados los recursos, se procede a su ejecución. Esta etapa comprende el desarrollo de las tareas de mantenimiento conforme a la planeación, los procedimientos técnicos y las recomendaciones del fabricante. Para ello, el personal debe consultar los manuales correspondientes y utilizar adecuadamente las herramientas, los insumos y los repuestos.
    .row.justify-content-center.mb-4
      .col-lg-6.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center De manera general, la ejecución comprende las siguientes acciones:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
        LineaTiempoD.color-acento-botones.especial
          .row(numero="1" titulo="Preparar el área de trabajo")
            .col-12.mb-4.mb-md-0
              p.mb-0 Disponer el espacio y los recursos necesarios para realizar la intervención.
          .row(numero="2" titulo="Identificar y acondicionar el equipo")
            .col-12.mb-4.mb-md-0
              p.mb-0 Reconocer la maquinaria y aplicar las medidas de aislamiento y seguridad requeridas antes de iniciar los trabajos.
          .row(numero="3" titulo="Consultar los procedimientos técnicos")
            .col-12.mb-4.mb-md-0
              p.mb-0 Revisar las instrucciones del fabricante y las especificaciones correspondientes a la intervención.
          .row(numero="4" titulo="Desarrollar las actividades programadas")
            .col-12.mb-4.mb-md-0
              p.mb-0 Realizar las operaciones de inspección, limpieza, lubricación, ajuste, sustitución de componentes o reparación, según corresponda.
          .row(numero="5" titulo="Verificar las condiciones del equipo")
            .col-12.mb-4.mb-md-0
              p.mb-0 Comprobar que las actividades se hayan ejecutado correctamente y realizar las pruebas técnicas pertinentes.
          .row(numero="6" titulo="Registrar los trabajos realizados")
            .col-12.mb-4.mb-md-0
              p.mb-0 Documentar las tareas ejecutadas, los recursos utilizados, las novedades y los resultados obtenidos.
      .col-lg-4.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img21.png', alt='')
    p.mb-4 El seguimiento permite comprobar que las actividades se desarrollen conforme a lo planeado y detectar oportunamente situaciones que puedan afectar su cumplimiento. Para ello, se pueden considerar los siguientes criterios:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t3/img22.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img23.svg", alt="").img100.m-auto
                  p.text-center Cumplimiento de las actividades establecidas en la orden de trabajo.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img24.svg", alt="").img100.m-auto
                  p.text-center Disponibilidad y utilización adecuada de los recursos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img25.svg", alt="").img100.m-auto
                  p.text-center Cumplimiento de los tiempos programados.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img26.svg", alt="").img100.m-auto
                  p.text-center Aplicación de los procedimientos técnicos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img27.svg", alt="").img100.m-auto
                  p.text-center Identificación y registro de novedades.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img28.svg", alt="").img100.m-auto
                  p.text-center Verificación de los resultados de la intervención.
    p.mb-4 Cuando se presentan diferencias entre lo planeado y lo ejecutado, es necesario analizar sus causas y determinar los ajustes correspondientes. Por ejemplo, la falta de un repuesto puede generar retrasos y requerir una modificación en la programación.
    .row.justify-content-center.mb-0
      .col.col-lg-5.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img29.jpg', alt='')
      .col.col-lg-5.col-12.order-lg-1.order-2
        .cajon.cajon.color-secundario.p-4.mb-3
          p.mb-0 La articulación entre la planeación, la ejecución y el control permite organizar el trabajo, optimizar los recursos y mantener un seguimiento de las intervenciones realizadas. Además, facilita la identificación de necesidades futuras, la prevención de interrupciones imprevistas y la generación de información útil para evaluar el mantenimiento.
        p.mb-0(data-aos="fade-down") Por tanto, la planeación debe estar vinculada con la ejecución y el registro de las actividades. De esta manera, cada intervención cuenta con una orientación técnica, responsables definidos y evidencias que permiten verificar su cumplimiento y aportar información para el mejoramiento del proceso de mantenimiento de maquinaria agrícola.
    separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Herramientas para el mantenimiento
    .row.justify-content-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img30.svg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        p.mb-3 Las herramientas son elementos fundamentales para realizar las actividades de mantenimiento de maquinaria agrícola, ya que permiten ejecutar operaciones de inspección, ajuste, desmontaje, montaje, reparación y sustitución de componentes. Su selección depende del tipo de intervención, las características del equipo y las especificaciones establecidas por el fabricante.
        .cajon.cajon.c01.px-4.py-1.mb-3
          p.mb-0 La utilización adecuada de las herramientas contribuye a la precisión de los trabajos, evita daños en los componentes y favorece el aprovechamiento de los recursos disponibles. Por esta razón, es necesario conocer sus características, aplicaciones y condiciones de uso.
        p.mb-0(data-aos="fade-down") Las herramientas pueden clasificarse de acuerdo con su función y el tipo de operación que permiten realizar. Entre las más utilizadas en el mantenimiento de maquinaria agrícola se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 10.
          span Clasificación de las herramientas utilizadas en el mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Tipo de herramienta
                th(data-aos="fade-down")(style= "width: 40%") Características y aplicación
                th(data-aos="fade-down")(style= "width: 40%") Ejemplos
            tbody
              tr
                td.td-c01(data-aos="fade-down") Herramientas manuales
                td.td-c01(data-aos="fade-down") Se utilizan mediante la fuerza aplicada por el operario para realizar operaciones de ajuste, sujeción, corte o desmontaje.
                td.td-c01(data-aos="fade-down") Llaves fijas, combinadas, Allen, destornilladores, alicates, martillos y extractores.
              tr
                td(data-aos="fade-down") Herramientas de medición
                td(data-aos="fade-down") Permiten determinar dimensiones, distancias, espesores, presiones y otras magnitudes necesarias para verificar las condiciones de los componentes.
                td(data-aos="fade-down") Flexómetro, calibrador, micrómetro, galgas de espesores y manómetros.
              tr
                td.td-c01(data-aos="fade-down") Herramientas de torque
                td.td-c01(data-aos="fade-down") Permiten aplicar una fuerza de apriete controlada, de acuerdo con los valores especificados por el fabricante.
                td.td-c01(data-aos="fade-down") Torquímetro o llave dinamométrica.
              tr
                td(data-aos="fade-down") Herramientas eléctricas
                td(data-aos="fade-down") Funcionan mediante energía eléctrica y facilitan operaciones de perforación, corte, lijado o ajuste.
                td(data-aos="fade-down") Taladro, esmeriladora y llave de impacto eléctrica.
              tr
                td.td-c01(data-aos="fade-down") Herramientas neumáticas
                td.td-c01(data-aos="fade-down") Utilizan aire comprimido para desarrollar operaciones que requieren fuerza o rapidez.
                td.td-c01(data-aos="fade-down") Pistola neumática de impacto, compresor y herramientas de aire comprimido.
              tr
                td(data-aos="fade-down") Equipos de diagnóstico
                td(data-aos="fade-down") Permiten identificar condiciones de funcionamiento y detectar posibles fallas en los sistemas de la maquinaria.
                td(data-aos="fade-down") Multímetro, escáner de diagnóstico y comprobadores de presión.
              tr
                td.td-c01(data-aos="fade-down") Equipos de elevación y soporte
                td.td-c01(data-aos="fade-down") Facilitan el levantamiento, desplazamiento o sostenimiento de componentes y maquinaria durante las intervenciones.
                td.td-c01(data-aos="fade-down") Gatos hidráulicos, soportes, polipastos y grúas de taller.
    p.mb-4 La selección de una herramienta debe responder a las características del trabajo y a las especificaciones técnicas de la maquinaria. Antes de utilizarla, es necesario considerar:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img31.svg' alt='AvatarTop')
          h4.text-center Tipo de intervención
          p.text-center Determinar si se requiere una herramienta para inspeccionar, medir, ajustar, desmontar, montar o reparar un componente.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img32.svg' alt='AvatarTop')
          h4.text-center Características del componente
          p.text-center Considerar sus dimensiones, material, ubicación y condiciones de acceso.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img33.svg' alt='AvatarTop')
          h4.text-center Especificaciones del fabricante
          p.text-center Consultar los procedimientos y valores técnicos establecidos para realizar la intervención.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img34.svg' alt='AvatarTop')
          h4.text-center Capacidad de la herramienta
          p.text-center Verificar que sea apropiada para la fuerza, presión, dimensión o magnitud requerida.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img35.svg' alt='AvatarTop')
          h4.text-center Estado de funcionamiento
          p.text-center Comprobar que no presente daños, desgaste excesivo o condiciones que afecten su desempeño.
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-12.col-lg-5.mb-lg-0.mb-4.d-flex.order-lg-2.order-1
        figure.w-100.d-flex.align-items-center
          img.w-100(src='@/assets/curso/temas/t3/img36.svg', alt='')
      .col-12.col-lg-5.d-flex.order-lg-1.order-2
        .cajon.c03.p-4.w-100.d-flex.align-items-center
          p.mb-0 Por ejemplo, cuando se requiere ajustar los elementos de sujeción de un componente del motor, debe utilizarse una herramienta de torque que permita aplicar el valor de apriete indicado en el manual técnico. De esta manera, se evita un ajuste insuficiente o excesivo que pueda ocasionar daños.
    p Las herramientas también requieren cuidados para conservar su funcionalidad y disponibilidad. Su mantenimiento comprende actividades de limpieza, inspección, lubricación cuando corresponda, calibración de los instrumentos de medición y almacenamiento adecuado.
    p.mb-4 Entre las principales recomendaciones se encuentran:
    .row.mb-4
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t3/img37.svg' alt='')
          .tarjeta.c03
            .p-4
              p.mb-0.text-center 1) Limpiar las herramientas después de utilizarlas y retirar residuos de grasa, aceite o suciedad.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t3/img38.svg' alt='')
          .tarjeta.c03
            .p-4
              p.mb-0.text-center Revisar periódicamente su estado físico y funcionamiento.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t3/img39.svg' alt='')
          .tarjeta.c03
            .p-4
              p.mb-0.text-center Verificar la calibración de los instrumentos de medición y torque, según las recomendaciones del fabricante y los procedimientos establecidos.
    .row.mb-4
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t3/img40.svg' alt='')
          .tarjeta.c03
            .p-4
              p.mb-0.text-center Almacenar las herramientas en espacios organizados, secos y protegidos.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t3/img41.svg' alt='')
          .tarjeta.c03
            .p-4
              p.mb-0.text-center Separar las herramientas defectuosas para evitar su utilización hasta que sean reparadas o reemplazadas.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t3/img42.svg' alt='')
          .tarjeta.c03
            .p-4
              p.mb-0.text-center Llevar registros de inspección, mantenimiento y calibración cuando corresponda.
    p.mb-0 La selección, utilización y conservación de las herramientas son aspectos esenciales para desarrollar las actividades de mantenimiento de maquinaria agrícola. Su gestión adecuada contribuye a la calidad de las intervenciones, la precisión de los trabajos y la disponibilidad de los recursos necesarios para atender los requerimientos técnicos de los equipos.
    separador
    #t_3_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.4 Insumos utilizados en el mantenimiento
    .row.justify-content-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img43.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-2.order-2
        .cajon.cajon.color-secundario.p-4.mb-4
          p.mb-0 Los insumos son materiales y productos que se utilizan durante las actividades de mantenimiento de maquinaria agrícola para realizar operaciones de lubricación, limpieza, protección, ajuste, reparación y conservación de los equipos. Su selección depende del tipo de maquinaria, los sistemas que la componen, las condiciones de funcionamiento y las especificaciones establecidas por el fabricante.
        p.mb-4(data-aos="fade-down") A diferencia de las herramientas, que se emplean para ejecutar diferentes operaciones y pueden utilizarse repetidamente, los insumos se consumen, se transforman o deben reponerse durante las intervenciones de mantenimiento. Por esta razón, es importante identificar sus características, aplicaciones y condiciones de uso.
        p.mb-0 Entre los principales insumos empleados en el mantenimiento de maquinaria agrícola se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 11.
          span Clasificación de los insumos utilizados en el mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Tipo de insumo
                th(data-aos="fade-down")(style= "width: 40%") Características y aplicación
                th(data-aos="fade-down")(style= "width: 40%") Ejemplos
            tbody
              tr
                td.td-c01(data-aos="fade-down") Lubricantes
                td.td-c01(data-aos="fade-down") Reducen la fricción y el desgaste entre las superficies de los componentes móviles.
                td.td-c01(data-aos="fade-down") Aceites para motor, aceites para transmisión y grasas lubricantes.
              tr
                td(data-aos="fade-down") Fluidos de funcionamiento
                td(data-aos="fade-down") Permiten el funcionamiento adecuado de determinados sistemas de la maquinaria.
                td(data-aos="fade-down") Líquido refrigerante, fluido hidráulico y líquido de frenos, cuando corresponda.
              tr
                td.td-c01(data-aos="fade-down") Productos de limpieza
                td.td-c01(data-aos="fade-down") Se utilizan para retirar suciedad, grasa, residuos y contaminantes de las superficies y componentes.
                td.td-c01(data-aos="fade-down") Desengrasantes, limpiadores de piezas y detergentes técnicos.
              tr
                td(data-aos="fade-down") Materiales de sellado
                td(data-aos="fade-down") Contribuyen a evitar fugas y garantizar la unión o estanqueidad entre componentes.
                td(data-aos="fade-down") Selladores, juntas líquidas y cintas de sellado compatibles con la aplicación.
              tr
                td.td-c01(data-aos="fade-down") Materiales de protección
                td.td-c01(data-aos="fade-down") Se utilizan para proteger superficies y componentes frente a la corrosión, la humedad o el deterioro.
                td.td-c01(data-aos="fade-down") Pinturas de protección, anticorrosivos y recubrimientos.
              tr
                td(data-aos="fade-down") Materiales de reparación
                td(data-aos="fade-down") Se emplean en determinadas intervenciones para unir, recuperar o acondicionar componentes.
                td(data-aos="fade-down") Electrodos, alambres de soldadura y materiales abrasivos.
    p.mb-4 La selección de los insumos debe realizarse de acuerdo con las características técnicas de la maquinaria y las condiciones de operación. No todos los productos son compatibles con cualquier equipo o sistema; por ello, es necesario consultar las recomendaciones del fabricante antes de utilizarlos.
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t3/img44.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img45.svg", alt="").img100.m-auto
                  h4.text-center Especificaciones técnicas
                  p.text-center Verificar las propiedades, características y requisitos del producto indicados por el fabricante de la maquinaria.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img46.svg", alt="").img100.m-auto
                  h4.text-center Compatibilidad
                  p.text-center Comprobar que el insumo sea apropiado para el sistema, componente o material en el que se utilizará.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img47.svg", alt="").img100.m-auto
                  h4.text-center Cantidad requerida
                  p.text-center Determinar la cantidad necesaria de acuerdo con el procedimiento de mantenimiento y la capacidad del sistema.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img48.svg", alt="").img100.m-auto
                  h4.text-center Calidad del producto
                  p.text-center Revisar que el insumo cumpla las especificaciones requeridas y se encuentre en condiciones adecuadas para su utilización.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img49.svg", alt="").img100.m-auto
                  h4.text-center Identificación y etiquetado
                  p.text-center Comprobar el nombre del producto, sus características y las indicaciones de uso.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img50.svg", alt="").img100.m-auto
                  h4.text-center Condiciones de almacenamiento
                  p.text-center Conservar los productos en sus envases correspondientes y bajo las condiciones recomendadas por el fabricante.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img51.svg", alt="").img100.m-auto
                  h4.text-center Fecha de vencimiento
                  p.text-center Verificar la vigencia del producto cuando aplique.
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-12.col-lg-5.mb-lg-0.mb-4.d-flex.order-lg-2.order-1
        figure.w-100.d-flex.align-items-center
          img.w-100(src='@/assets/curso/temas/t3/img52.svg', alt='')
      .col-12.col-lg-5.d-flex.order-lg-1.order-2
        .cajon.c03.p-4.w-100.d-flex.align-items-center
          p.mb-0 Por ejemplo, durante el cambio de aceite del motor de un tractor, se debe seleccionar un lubricante que cumpla con el grado de viscosidad y las especificaciones indicadas en el manual técnico. La utilización de un producto inadecuado puede afectar la lubricación y el funcionamiento del motor.
    p.mb-4 La disponibilidad y conservación de los insumos son aspectos importantes para garantizar la continuidad de las actividades de mantenimiento. Por esta razón, se requiere mantener un control de las existencias, las cantidades utilizadas y las necesidades de reposición.
    .row.justify-content-center.mb-4
      .cajon.c02.px-4.py-4.h-100.w-100.d-flex.align-items-center
        .row.justify-content-center.align-items-center
          p.mb-4 Entre las principales recomendaciones para su control y almacenamiento se encuentran:
          .col.col-12
            .tarjeta.tarjeta--blanca.p-4
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Mantener los productos identificados y en sus envases originales o recipientes compatibles debidamente rotulados.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Almacenar los insumos en espacios adecuados, protegidos de la humedad, el calor y otras condiciones que puedan alterar sus propiedades.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Separar los productos de acuerdo con sus características y compatibilidad.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Evitar la mezcla de lubricantes, fluidos o productos químicos diferentes.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Revisar periódicamente las existencias y las condiciones de los envases.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Registrar las entradas, salidas y cantidades utilizadas durante las intervenciones.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Consultar las fichas de datos de seguridad de los productos químicos y aplicar las medidas de manejo correspondientes.
    p.mb-4 Los insumos que, por sus características, generen residuos peligrosos deben gestionarse de acuerdo con los procedimientos ambientales establecidos para su almacenamiento y disposición. Este aspecto se relaciona con la gestión ambiental abordada en el apartado 1 de este componente formativo.
    .row.justify-content-center.mb-0
      .col.col-12
        .cajon.cajon.color-secundario.p-4.mb-0
          p.mb-0 La selección, utilización y control de los insumos permiten desarrollar las actividades de mantenimiento con criterios técnicos y de calidad. Su gestión adecuada contribuye a conservar los componentes de la maquinaria, evitar el uso de productos incompatibles y garantizar la disponibilidad de los materiales necesarios para las intervenciones.
    separador
    #t_3_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.5 Repuestos
    p.mb-4 Los repuestos son componentes o piezas que se utilizan para sustituir elementos de la maquinaria agrícola que presentan desgaste, deterioro, daño o pérdida de funcionalidad. Su utilización permite recuperar las condiciones de funcionamiento de los equipos y garantizar la continuidad de las actividades agropecuarias.
    figure.mb-4
      img(src='@/assets/curso/temas/t3/img53.png', alt='') 
    .cajon.c01.p-4.mb-4
      p.mb-0 A diferencia de los insumos, que generalmente se consumen durante las labores de mantenimiento, los repuestos corresponden a piezas o componentes que reemplazan otros existentes en la maquinaria. Su selección debe responder a las características técnicas del equipo y a las especificaciones establecidas por el fabricante.
    p.mb-4 Los repuestos utilizados en la maquinaria agrícola pueden agruparse según el sistema al que pertenecen y la función que desempeñan. Entre los más comunes se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 12.
          span Clasificación de los repuestos
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Sistema de la maquinaria
                th(data-aos="fade-down")(style= "width: 40%") Repuestos
                th(data-aos="fade-down")(style= "width: 40%") Función
            tbody
              tr
                td.td-c01(data-aos="fade-down") Motor
                td.td-c01(data-aos="fade-down") Filtros de aceite, aire y combustible; pistones; anillos; correas y empaques.
                td.td-c01(data-aos="fade-down") Permiten sustituir componentes relacionados con el funcionamiento, la protección y la alimentación del motor.
              tr
                td(data-aos="fade-down") Sistema de transmisión
                td(data-aos="fade-down") Engranajes, rodamientos, discos de embrague y retenedores.
                td(data-aos="fade-down") Transmiten el movimiento y la potencia hacia los diferentes mecanismos de la maquinaria.
              tr
                td.td-c01(data-aos="fade-down") Sistema hidráulico
                td.td-c01(data-aos="fade-down") Mangueras, sellos, retenedores, filtros y conexiones.
                td.td-c01(data-aos="fade-down") Permiten conservar la presión y el funcionamiento de los circuitos hidráulicos.
              tr
                td(data-aos="fade-down") Sistema eléctrico
                td(data-aos="fade-down") Fusibles, relés, interruptores, sensores y conectores.
                td(data-aos="fade-down") Restablecen las funciones de alimentación, control y señalización eléctrica.
              tr
                td.td-c01(data-aos="fade-down") Sistema de refrigeración
                td.td-c01(data-aos="fade-down") Mangueras, termostatos, tapas y bombas de agua.
                td.td-c01(data-aos="fade-down") Contribuyen a mantener las condiciones adecuadas de temperatura del motor.
              tr
                td(data-aos="fade-down") Sistema de rodamiento y desplazamiento
                td(data-aos="fade-down") Neumáticos, rodamientos, bujes y componentes de dirección.
                td(data-aos="fade-down") Facilitan el desplazamiento, la estabilidad y la movilidad del equipo.
    p.mb-4 La selección de los repuestos debe realizarse con criterios técnicos para garantizar su compatibilidad y funcionamiento en la maquinaria. La utilización de piezas inadecuadas puede ocasionar daños en otros componentes, afectar el rendimiento del equipo o generar nuevas fallas.
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
        LineaTiempoD.color-acento-botones.especial
          .row(numero="1" titulo="Identificación del equipo")
            .col-12.mb-4.mb-md-0
              p.mb-0 Reconocer la marca, el modelo, la referencia y el número de serie de la maquinaria.
          .row(numero="2" titulo="Identificación del componente")
            .col-12.mb-4.mb-md-0
              p.mb-0 Determinar la pieza que requiere sustitución y sus características.
          .row(numero="3" titulo="Referencia del fabricante")
            .col-12.mb-4.mb-md-0
              p.mb-0 Consultar el código o número de parte indicado en el catálogo o manual técnico.
          .row(numero="4" titulo="Compatibilidad")
            .col-12.mb-4.mb-md-0
              p.mb-0 Comprobar que el repuesto corresponda al sistema y modelo de maquinaria en el que será instalado.
          .row(numero="5" titulo="Calidad y procedencia")
            .col-12.mb-4.mb-md-0
              p.mb-0 Verificar las características del producto, su fabricante y las condiciones de comercialización.
          .row(numero="6" titulo="Condiciones de instalación")
            .col-12.mb-4.mb-md-0
              p.mb-0 Revisar los requisitos técnicos para su montaje y funcionamiento.
      .col-lg-6.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img54.jpg', alt='')
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-10.col-12
        p.mb-4 Los repuestos pueden ser originales, fabricados o comercializados por el fabricante de la maquinaria, o equivalentes, producidos por otros proveedores y diseñados para cumplir una función similar. En ambos casos, es necesario verificar que cumplan las especificaciones técnicas y sean compatibles con el equipo.
        .cajon.c02.p-4.mb-4
          p.mb-0 La disponibilidad de repuestos es fundamental para atender oportunamente las necesidades de mantenimiento y evitar retrasos en las intervenciones. Para ello, se requiere identificar los componentes de mayor utilización, controlar las existencias y establecer cantidades de reserva de acuerdo con las necesidades de la maquinaria.
        p.mb-0 Su almacenamiento debe realizarse en espacios organizados, limpios y protegidos de la humedad, el polvo, la corrosión y otros factores que puedan deteriorarlos. Además, se recomienda:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t3/img55.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img56.svg", alt="").img100.m-auto
                  p.text-center Clasificar los repuestos según el sistema o tipo de maquinaria al que pertenecen.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img57.svg", alt="").img100.m-auto
                  p.text-center Identificar cada pieza mediante códigos, referencias o etiquetas.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img58.svg", alt="").img100.m-auto
                  p.text-center Conservar los repuestos en sus empaques cuando sea necesario para protegerlos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img59.svg", alt="").img100.m-auto
                  p.text-center Ubicar los componentes de manera que se facilite su identificación y consulta.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img60.svg", alt="").img100.m-auto
                  p.text-center Controlar las entradas, salidas y existencias.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img61.svg", alt="").img100.m-auto
                  p.text-center Revisar periódicamente su estado y condiciones de conservación.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img62.svg", alt="").img100.m-auto
                  p.text-center Registrar los repuestos utilizados en cada intervención de mantenimiento.
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.color-secundario.p-4.mb-0
          p.mb-0 La gestión de repuestos también requiere establecer criterios para su adquisición y reposición. Para ello, se deben considerar la frecuencia de uso, los tiempos de entrega de los proveedores, la disponibilidad en el mercado y la importancia del componente para el funcionamiento de la maquinaria.
    p.mb-0 En consecuencia, la identificación, selección, disponibilidad y almacenamiento de los repuestos son actividades esenciales para organizar el mantenimiento de maquinaria agrícola. Su adecuada gestión permite reducir los tiempos de espera, evitar sustituciones incorrectas y disponer de los componentes necesarios para realizar las intervenciones conforme a los requerimientos técnicos.
    separador
    #t_3_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.6 Manuales técnicos para el mantenimiento
    .bloque-texto-g.bloque-texto-g--inverso.bl01.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-up")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img63.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los manuales técnicos son documentos que contienen información, instrucciones y especificaciones proporcionadas por los fabricantes para orientar el funcionamiento, la inspección, el mantenimiento y la reparación de la maquinaria agrícola. Constituyen una fuente de consulta fundamental para realizar las intervenciones de acuerdo con las características y los requerimientos técnicos de cada equipo.
        br
        br
        p.mb-0 Estos documentos permiten conocer los procedimientos que deben seguirse, los intervalos de mantenimiento, las herramientas requeridas, los tipos de lubricantes y fluidos recomendados, así como las especificaciones de los componentes. Su consulta contribuye a evitar procedimientos inadecuados y a conservar la maquinaria en condiciones apropiadas de funcionamiento.
    p.mb-4 De acuerdo con su finalidad, los fabricantes pueden proporcionar diferentes documentos para orientar el uso y mantenimiento de la maquinaria agrícola. Entre los más comunes se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 13.
          span Tipos de manuales técnicos
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Tipo de manual
                th(data-aos="fade-down")(style= "width: 70%") Características y contenido
            tbody
              tr
                td.td-c01(data-aos="fade-down") Manual del operador
                td.td-c01(data-aos="fade-down") Presenta información sobre el funcionamiento de la maquinaria, los controles, los sistemas, las recomendaciones de uso y las operaciones básicas de mantenimiento.
              tr
                td(data-aos="fade-down") Manual de mantenimiento
                td(data-aos="fade-down") Contiene los procedimientos de mantenimiento preventivo, las frecuencias de intervención, los puntos de lubricación, los ajustes y las inspecciones requeridas.
              tr
                td.td-c01(data-aos="fade-down") Manual de reparación o servicio
                td.td-c01(data-aos="fade-down") Proporciona instrucciones técnicas para desmontar, inspeccionar, reparar y montar componentes o sistemas de la maquinaria.
              tr
                td(data-aos="fade-down") Catálogo de partes o repuestos
                td(data-aos="fade-down") Contiene ilustraciones, despieces, códigos y referencias de los componentes que conforman el equipo, facilitando su identificación y adquisición.
              tr
                td.td-c01(data-aos="fade-down") Manual de diagnóstico
                td.td-c01(data-aos="fade-down") Incluye información para identificar posibles fallas, interpretar códigos de error y orientar los procedimientos de comprobación de los sistemas.
    p.mb-4 Los manuales pueden incluir información específica que orienta las actividades de mantenimiento. Entre los principales contenidos se encuentran:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t3/img64.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img65.svg", alt="").img100.m-auto
                  h4.text-center Identificación del equipo
                  p.text-center Marca, modelo, número de serie y características generales de la maquinaria.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img66.svg", alt="").img100.m-auto
                  h4.text-center Especificaciones técnicas
                  p.text-center Dimensiones, capacidades, características de los componentes y parámetros de funcionamiento.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img67.svg", alt="").img100.m-auto
                  h4.text-center Intervalos de mantenimiento
                  p.text-center Frecuencias o periodos establecidos para realizar inspecciones, cambios de fluidos, lubricación y sustitución de elementos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img68.svg", alt="").img100.m-auto
                  h4.text-center Procedimientos de mantenimiento
                  p.text-center Instrucciones para ejecutar operaciones de limpieza, ajuste, inspección, desmontaje y montaje.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img69.svg", alt="").img100.m-auto
                  h4.text-center Lubricantes y fluidos recomendados
                  p.text-center Tipos, grados, especificaciones y cantidades requeridas para los diferentes sistemas.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img70.svg", alt="").img100.m-auto
                  h4.text-center Valores de ajuste
                  p.text-center Parámetros técnicos, como tolerancias, presiones y valores de torque, necesarios para realizar determinadas intervenciones.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img71.svg", alt="").img100.m-auto
                  h4.text-center Diagramas y esquemas
                  p.text-center Representaciones de los sistemas eléctricos, hidráulicos, mecánicos y otros componentes de la maquinaria.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img72.svg", alt="").img100.m-auto
                  h4.text-center Información para el diagnóstico
                  p.text-center Indicaciones sobre síntomas, posibles causas de fallas y procedimientos de comprobación.
    p.mb-4 La consulta de los manuales debe realizarse antes de iniciar una intervención, especialmente cuando se requiere ejecutar procedimientos específicos, sustituir componentes o realizar ajustes. Para aprovechar adecuadamente esta información, se recomienda seguir estos pasos:
    .row.justify-content-center.bg04
      .col-lg-10.col-12
        PasosA.color-primario.mb-4(tipo="n")
          .row.justify-content-center
            .col-lg-10.order-lg-1.order-2(data-aos="fade-right")
              h4 Identificar la maquinaria
              p.mb-0 Comprobar la marca, el modelo y el número de serie para seleccionar el documento correspondiente.
            .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
              img(src='@/assets/curso/temas/t3/img73.svg', alt="")
          .row.justify-content-center
            .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
              img(src='@/assets/curso/temas/t3/img74.svg', alt="")
            .col-lg-10(data-aos="fade-left")
              h4 Localizar la información requerida
              p.mb-0 Consultar el índice y los apartados relacionados con el sistema o componente que requiere mantenimiento.
          .row.justify-content-center
            .col-lg-10.order-lg-1.order-2(data-aos="fade-right")
              h4 Revisar las especificaciones
              p.mb-0 Identificar los valores técnicos, los materiales, las herramientas y los insumos recomendados.
            .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
              img(src='@/assets/curso/temas/t3/img75.svg', alt="")
          .row.justify-content-center
            .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
              img(src='@/assets/curso/temas/t3/img76.svg', alt="")
            .col-lg-10(data-aos="fade-left")
              h4 Interpretar el procedimiento
              p.mb-0 Comprender la secuencia de operaciones y las indicaciones establecidas por el fabricante.
          .row.justify-content-center
            .col-lg-10.order-lg-1.order-2(data-aos="fade-right")
              h4 Aplicar las instrucciones
              p.mb-0 Desarrollar las actividades conforme al procedimiento técnico correspondiente.
            .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
              img(src='@/assets/curso/temas/t3/img77.svg', alt="")
          .row.justify-content-center
            .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
              img(src='@/assets/curso/temas/t3/img78.svg', alt="")
            .col-lg-10(data-aos="fade-left")
              h4 Verificar los resultados
              p.mb-0 Comprobar que la intervención cumpla las especificaciones y condiciones de funcionamiento indicadas.
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.color-secundario.p-4.mb-0
          p.mb-0 Por ejemplo, cuando se realiza el cambio de aceite del motor de un tractor, el manual de mantenimiento permite consultar el tipo de lubricante recomendado, la capacidad del sistema, el intervalo de sustitución y el procedimiento para realizar la operación.
    .row.justify-content-center.mb-4
      .cajon.c02.px-4.py-4.h-100.w-100.d-flex.align-items-center
        .row.justify-content-center.align-items-center
          p La utilización de estos documentos permite:
          .col.col-lg-5.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
            figure
              img(src='@/assets/curso/temas/t3/img79.svg', alt='')
          .col.col-lg-7.col-12.order-lg-1.order-2
            .tarjeta.tarjeta--blanca.p-4
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Aplicar procedimientos acordes con las especificaciones del fabricante.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Identificar correctamente los componentes y sistemas de la maquinaria.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Seleccionar herramientas, insumos y repuestos compatibles.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Realizar ajustes y sustituciones con los parámetros establecidos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Reconocer posibles fallas y orientar su diagnóstico.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Evitar intervenciones que puedan ocasionar daños en los equipos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Mantener criterios técnicos durante la ejecución del mantenimiento.
    p.mb-4 Es importante utilizar documentación correspondiente al modelo y versión de la maquinaria, y comprobar que se encuentre actualizada cuando el fabricante publique modificaciones o información complementaria. Asimismo, los manuales deben estar disponibles para el personal responsable de las intervenciones, en formato físico o digital.
    .row.justify-content-center.mb-0
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img80.svg', alt='')
      .col.col-lg-11.col-12.order-lg-2.order-2
        .cajon.cajon.c02.color-primario.px-4.py-1
          p.mb-0(data-aos="fade-down") En consecuencia, los manuales técnicos constituyen una herramienta de consulta indispensable para organizar y ejecutar las actividades de mantenimiento de maquinaria agrícola. Su aplicación favorece la precisión de los procedimientos, el uso adecuado de los recursos y el cumplimiento de las especificaciones técnicas establecidas por el fabricante.
    separador
    #t_3_7.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.7 Gestión de la información y documentación
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-lg-7.col-12.order-lg-2.order-2
        .cajon.c01.px-4.py-3.h-100.w-100
          p.mb-4 La gestión de la información y documentación comprende las actividades relacionadas con la recopilación, organización, registro, actualización, consulta y conservación de los documentos que se generan durante el mantenimiento de maquinaria agrícola. Su propósito es disponer de información confiable y accesible que permita conocer las condiciones de los equipos, hacer seguimiento a las intervenciones y respaldar las decisiones relacionadas con su funcionamiento y mantenimiento.
          .row.mb-0
            .col-lg-2.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t3/img82.svg', alt='')
            .col.col-10
              p.mb-0(data-aos="fade-down") Durante estas actividades se genera información sobre las inspecciones realizadas, las fallas identificadas, los procedimientos aplicados, los recursos utilizados y los resultados obtenidos. Por esta razón, es necesario establecer mecanismos para registrar y organizar los datos, de manera que puedan consultarse cuando se requiera realizar nuevas intervenciones o evaluar el mantenimiento.
      .col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-4
        figure
          img(src='@/assets/curso/temas/t3/img81.jpg', alt='')
    p.mb-4 Entre los principales documentos que permiten gestionar la información del mantenimiento de maquinaria agrícola se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 14.
          span Documentos utilizados en el mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Documento
                th(data-aos="fade-down")(style= "width: 70%") Descripción y finalidad
            tbody
              tr
                td.td-c01(data-aos="fade-down") Orden de trabajo
                td.td-c01(data-aos="fade-down") Registra la intervención que debe realizarse, el equipo involucrado, las actividades requeridas y el personal responsable.
              tr
                td(data-aos="fade-down") Lista de verificación
                td(data-aos="fade-down") Permite comprobar el cumplimiento de actividades y condiciones técnicas durante las inspecciones o intervenciones.
              tr
                td.td-c01(data-aos="fade-down") Registro de mantenimiento
                td.td-c01(data-aos="fade-down") Documenta las actividades realizadas, las fechas, los recursos utilizados y los resultados obtenidos.
              tr
                td(data-aos="fade-down") Historial de mantenimiento
                td(data-aos="fade-down") Consolida las intervenciones realizadas a una maquinaria durante su periodo de funcionamiento.
              tr
                td.td-c01(data-aos="fade-down") Reporte de fallas
                td.td-c01(data-aos="fade-down") Describe las novedades identificadas, los síntomas, las posibles causas y las acciones desarrolladas.
              tr
                td(data-aos="fade-down") Registro de repuestos e insumos
                td(data-aos="fade-down") Permite documentar los materiales y componentes utilizados durante las actividades de mantenimiento.
              tr
                td.td-c01(data-aos="fade-down") Informe técnico
                td.td-c01(data-aos="fade-down") Presenta los resultados de una intervención, las condiciones encontradas, las actividades ejecutadas y las recomendaciones correspondientes.
              tr
                td(data-aos="fade-down") Manuales y fichas técnicas
                td(data-aos="fade-down") Proporcionan información sobre las características de los equipos, los procedimientos y las especificaciones del fabricante.
    p.mb-4 La información debe gestionarse de manera ordenada para facilitar su consulta, actualización y utilización en las actividades de mantenimiento. Para ello, se pueden considerar las siguientes acciones:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t3/img83.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img84.svg", alt="").img100.m-auto
                  h4.text-center Recopilar la información
                  p.text-center Reunir los datos y documentos relacionados con las inspecciones, las intervenciones, las fallas y los recursos utilizados.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img85.svg", alt="").img100.m-auto
                  h4.text-center Registrar los datos
                  p.text-center Consignar la información en los formatos establecidos, procurando que sea clara, completa y verificable.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img86.svg", alt="").img100.m-auto
                  h4.text-center Clasificar los documentos
                  p.text-center Organizarlos según el equipo, el tipo de mantenimiento, la fecha o la naturaleza de la intervención.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img87.svg", alt="").img100.m-auto
                  h4.text-center Verificar la información
                  p.text-center Comprobar que los registros estén completos y correspondan a las actividades realizadas.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img88.svg", alt="").img100.m-auto
                  h4.text-center Actualizar los documentos
                  p.text-center Incorporar los nuevos datos y resultados cada vez que se efectúe una intervención.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img89.svg", alt="").img100.m-auto
                  h4.text-center Facilitar la consulta 
                  p.text-center Mantener los documentos organizados y disponibles para el personal autorizado.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img90.svg", alt="").img100.m-auto
                  h4.text-center Conservar los registros
                  p.text-center Aplicar las condiciones de almacenamiento y protección definidas por la organización.
    p.mb-4 La gestión documental también requiere establecer responsables para elaborar, revisar, actualizar y conservar los registros. Esto permite mantener la continuidad de la información, evitar la pérdida de documentos y facilitar el seguimiento de las actividades realizadas.
    .row.justify-content-center.mb-4
      .cajon.c02.px-4.py-4.h-100.w-100.d-flex.align-items-center
        .row.justify-content-center.align-items-center
          p Una adecuada gestión de la información permite:
          .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
            figure
              img(src='@/assets/curso/temas/t3/img91.svg', alt='')
          .col.col-lg-8.col-12.order-lg-1.order-2
            .tarjeta.tarjeta--blanca.p-4
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Conocer el historial de mantenimiento de cada equipo.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Identificar intervenciones anteriores y fallas recurrentes.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Consultar los procedimientos y las especificaciones técnicas.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Hacer seguimiento a las actividades programadas y ejecutadas.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Controlar el uso de herramientas, insumos y repuestos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Sustentar la evaluación de los resultados del mantenimiento.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Proporcionar información para establecer acciones correctivas y oportunidades de mejora.
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img92.svg', alt='')
      .col.col-lg-11.col-12.order-lg-2.order-2
        .cajon.cajon.c01.px-4.py-1
          p.mb-0(data-aos="fade-down") Por ejemplo, cuando una maquinaria presenta nuevamente una falla en el sistema hidráulico, la consulta de los registros anteriores permite conocer las intervenciones realizadas, los componentes sustituidos y los resultados obtenidos. Esta información sirve como referencia para orientar una nueva revisión y evitar repetir procedimientos sin considerar los antecedentes del equipo.
    p.mb-0 En consecuencia, la gestión de la información y documentación constituye un soporte para la organización, ejecución y evaluación del mantenimiento de maquinaria agrícola. Los registros deben mantenerse actualizados, organizados y disponibles, ya que proporcionan evidencias de las intervenciones y facilitan la toma de decisiones durante el proceso de mantenimiento.
    separador
    #t_3_8.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.8 Gestión de inventarios
    p.mb-4 La gestión de inventarios comprende los procesos de planificación, organización, registro y control de los materiales, insumos, herramientas y repuestos disponibles para realizar las actividades de mantenimiento de maquinaria agrícola. Su finalidad es garantizar la disponibilidad de los recursos necesarios, evitar faltantes o acumulaciones innecesarias y facilitar el seguimiento de las existencias.
    .bloque-texto-g.bl01.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img93.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 En los talleres de mantenimiento, una adecuada gestión de inventarios permite conocer qué elementos se encuentran disponibles, cuáles se han utilizado, qué cantidades deben reponerse y en qué momento es necesario realizar nuevas adquisiciones. Para ello, se requiere mantener información actualizada sobre las entradas, salidas, cantidades disponibles y características de los elementos almacenados.
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center El inventario puede incluir diferentes recursos utilizados durante el mantenimiento, entre ellos:
    .row.mb-4
      .col-lg.col-md-6.mb-lg-0.mb-4(data-aos="fade-right")
        .tarjeta-numerada.color-primario.px-5.py-4.h-100
          .tarjeta-numerada__numero
            .h2 1
          h4.text-center Repuestos
          p.text-center.mb-0 Filtros, correas, rodamientos, mangueras, empaques y otros componentes de sustitución.
      .col-lg.col-md-6.mb-lg-0.mb-4(data-aos="flip-right")
        .tarjeta-numerada.color-secundario.px-4.py-4.h-100
          .tarjeta-numerada__numero
            .h2 2
          h4.text-center Insumos
          p.text-center.mb-0 Aceites, lubricantes, grasas, refrigerantes y productos de limpieza.
      .col-lg.col-md-6.mb-lg-0.mb-4(data-aos="flip-left")
        .tarjeta-numerada.color-acento-contenido.px-4.py-4.h-100
          .tarjeta-numerada__numero
            .h2 3
          h4.text-center Herramientas
          p.text-center.mb-0 Llaves, destornilladores, alicates, instrumentos de medición y equipos de diagnóstico.
      .col-lg.col-md-6.mb-lg-0.mb-4(data-aos="fade-left")
        .tarjeta-numerada.c01.px-4.py-4.h-100
          .tarjeta-numerada__numero
            .h2 4
          h4.text-center Materiales auxiliares
          p.text-center.mb-0 Elementos de fijación, sellado, limpieza y protección utilizados durante las intervenciones.
    p.mb-4 La gestión de inventarios requiere desarrollar actividades que permitan controlar los recursos desde su ingreso hasta su utilización o reposición. Entre las principales etapas se encuentran:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img94.svg' alt='AvatarTop')
          h4.text-center Identificación y clasificación
          p.text-center Reconocer los elementos que conforman el inventario y agruparlos según su tipo, función, sistema de maquinaria o características.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img95.svg' alt='AvatarTop')
          h4.text-center Registro de entradas
          p.text-center Documentar los materiales y repuestos que ingresan, indicando su descripción, código, cantidad, fecha de recepción y proveedor.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img96.svg' alt='AvatarTop')
          h4.text-center Almacenamiento
          p.text-center Ubicar los elementos en espacios adecuados, identificados y organizados para facilitar su localización y conservación.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img97.svg' alt='AvatarTop')
          h4.text-center Registro de salidas
          p.text-center Documentar los recursos entregados o utilizados durante las actividades de mantenimiento, indicando la cantidad y el destino.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img98.svg' alt='AvatarTop')
          h4.text-center Actualización de existencias
          p.text-center Ajustar las cantidades disponibles después de cada entrada o salida.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img99.svg' alt='AvatarTop')
          h4.text-center Verificación física
          p.text-center Comparar periódicamente las cantidades registradas con los elementos que realmente se encuentran almacenados.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img100.svg' alt='AvatarTop')
          h4.text-center Reposición de existencias
          p.text-center Identificar los elementos que requieren adquisición o reposición, considerando su consumo, disponibilidad y tiempo de entrega.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img101.svg' alt='AvatarTop')
          h4.text-center Análisis del inventario
          p.text-center Revisar los movimientos y niveles de existencias para reconocer necesidades, detectar diferencias y mejorar el control de los recursos.
    p.mb-4 Existen diferentes métodos que facilitan la organización y el control de los elementos almacenados. Su aplicación depende de las características del inventario, la cantidad de recursos y las necesidades de la organización.
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 15.
          span Métodos para el control de inventarios
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Método
                th(data-aos="fade-down")(style= "width: 40%") Descripción
                th(data-aos="fade-down")(style= "width: 40%") Aplicación en mantenimiento
            tbody
              tr
                td.td-c01(data-aos="fade-down") PEPS (primeras entradas, primeras salidas)
                td.td-c01(data-aos="fade-down") Los primeros elementos que ingresan son los primeros que se utilizan o despachan.
                td.td-c01(data-aos="fade-down") Facilita la rotación de insumos y productos que pueden deteriorarse o tener fecha de vencimiento.
              tr
                td(data-aos="fade-down") UEPS (últimas entradas, primeras salidas)
                td(data-aos="fade-down") Los últimos elementos que ingresan son los primeros que se utilizan o despachan.
                td(data-aos="fade-down") Es un método de registro de movimientos que puede estudiarse para comprender diferentes formas de control; su aplicación contable depende de las normas vigentes.
              tr
                td.td-c01(data-aos="fade-down") Clasificación ABC
                td.td-c01(data-aos="fade-down") Organiza los elementos según su importancia económica, valor de consumo o impacto en el inventario.
                td.td-c01(data-aos="fade-down") Permite concentrar el control en los repuestos e insumos de mayor valor o importancia para el mantenimiento.
              tr
                td(data-aos="fade-down") Inventario mínimo y máximo
                td(data-aos="fade-down") Establece cantidades límite para controlar las existencias y orientar su reposición.
                td(data-aos="fade-down") Ayuda a evitar faltantes y acumulaciones innecesarias de repuestos e insumos.
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img102.svg', alt='')
      .col.col-lg-11.col-12.order-lg-2.order-2
        .cajon.cajon.c01.px-4.py-3
          p.mb-0(data-aos="fade-down") El control de inventarios puede realizarse mediante registros físicos, hojas de cálculo o programas especializados. La selección depende del tamaño del taller, la cantidad de elementos almacenados y los recursos tecnológicos disponibles.
    .row.justify-content-center.mb-4
      .col-lg-6.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Entre las herramientas que pueden utilizarse se encuentran:
    .desktop
      .row.mb-4
        .col-6.col-md-3.mb-4.mb-xl-0
          .tarjeta.tarjeta-slide.arriba.tarjeta.c06(@mouseover="indicadorTarjetaSlide = false")
            .indicador--hover(v-if="indicadorTarjetaSlide")
            .tarjeta-slide__contenedor
              .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img103.png')})`}")
              .tarjeta-slide__contenido.p-auto.p-xl-5
                h4 Microsoft Excel
                p.mb-0 Permite elaborar tablas de inventario, registrar entradas y salidas, calcular existencias, establecer alertas de reposición y generar gráficos o informes mediante fórmulas y filtros.
        .col-6.col-md-3.mb-4.mb-xl-0
          .tarjeta.tarjeta-slide.arriba.tarjeta.c06(@mouseover="indicadorTarjetaSlide = false")
            .tarjeta-slide__contenedor
              .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img104.png')})`}")
              .tarjeta-slide__contenido.p-auto.p-xl-5
                h4 Google Sheets (Hojas de cálculo de Google)
                p.mb-0 Facilita el registro y seguimiento de inventarios mediante hojas de cálculo compartidas, actualización de datos y trabajo colaborativo en línea.
        .col-6.col-md-3.mb-4.mb-xl-0
          .tarjeta.tarjeta-slide.arriba.tarjeta.c06(@mouseover="indicadorTarjetaSlide = false")
            .tarjeta-slide__contenedor
              .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img105.png')})`}")
              .tarjeta-slide__contenido.p-auto.p-xl-5
                h4 Odoo Inventario
                p.mb-0 Es un sistema de gestión que permite controlar existencias, registrar movimientos, organizar ubicaciones de almacenamiento y gestionar operaciones de recepción y despacho.
        .col-6.col-md-3.mb-4.mb-xl-0
          .tarjeta.tarjeta-slide.arriba.tarjeta.c06(@mouseover="indicadorTarjetaSlide = false")
            .tarjeta-slide__contenedor
              .tarjeta-slide__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img106.png')})`}")
              .tarjeta-slide__contenido.p-auto.p-xl-5
                h4 ERPNext
                p.mb-0 Es un sistema de planificación de recursos empresariales que incluye funciones para administrar artículos, almacenes, movimientos de inventario, compras y proveedores.
    .movil.mb-0
      .row.justify-content-center.align-items-center.mb-5
        .col-md-10.col-12
          .tarjeta.tarjeta.c06.p-4
            figure.mb-3
              img(src='@/assets/curso/temas/t3/img107.png', alt='')
            h4 Microsoft Excel
            p.mb-0 Permite elaborar tablas de inventario, registrar entradas y salidas, calcular existencias, establecer alertas de reposición y generar gráficos o informes mediante fórmulas y filtros.
      .row.justify-content-center.align-items-center.mb-5
        .col-md-10.col-12
          .tarjeta.tarjeta.c06.p-4
            figure.mb-3
              img(src='@/assets/curso/temas/t3/img108.png', alt='')
            h4 Google Sheets (Hojas de cálculo de Google)
            p.mb-0 Facilita el registro y seguimiento de inventarios mediante hojas de cálculo compartidas, actualización de datos y trabajo colaborativo en línea.
      .row.justify-content-center.align-items-center.mb-5
        .col-md-10.col-12
          .tarjeta.tarjeta.c06.p-4
            figure.mb-3
              img(src='@/assets/curso/temas/t3/img109.png', alt='')
            h4 Odoo Inventario
            p.mb-0 Es un sistema de gestión que permite controlar existencias, registrar movimientos, organizar ubicaciones de almacenamiento y gestionar operaciones de recepción y despacho.
      .row.justify-content-center.align-items-center.mb-5
        .col-md-10.col-12
          .tarjeta.tarjeta.c06.p-4
            figure.mb-3
              img(src='@/assets/curso/temas/t3/img110.png', alt='')
            h4 ERPNext
            p.mb-0 Es un sistema de planificación de recursos empresariales que incluye funciones para administrar artículos, almacenes, movimientos de inventario, compras y proveedores.
    .row.justify-content-center.mb-4
      .cajon.c02.px-4.py-4.h-100.w-100.d-flex.align-items-center
        .row.justify-content-center.align-items-center
          .row.align-items-center.mb-4(data-aos="flip-down")
            .col-auto.pe-0(style="z-index:2")
              figure
                img(src='@/assets/curso/ico.svg', style="width: 57px" ,alt='').m-auto
            .col-lg-auto.col-9.titulo01(style="z-index:1")
              .p-3
                h3.mb-0.ms-2 Ejemplo de registro y control de inventario
          p En un taller de mantenimiento de maquinaria agrícola se dispone de diferentes repuestos para atender las intervenciones de los tractores. Para controlar su disponibilidad, se puede utilizar una hoja de cálculo que registre las entradas, las salidas y las existencias.
          .row.justify-content-center.mb-4(data-aos="flip-up")
            .tarjeta.tarjeta--blanca.p-4.mb-0
              .col.col-12
                .titulo-sexto.color-acento-contenido
                  h5 Tabla 16.
                  span Registro y control de inventario
                .tabla-a.color-acento-contenido
                  table
                    thead
                      tr
                        th(data-aos="fade-down") Código
                        th(data-aos="fade-down") Repuesto
                        th(data-aos="fade-down") Existencia inicial
                        th(data-aos="fade-down") Entradas
                        th(data-aos="fade-down") Salidas
                        th(data-aos="fade-down") Existencia actual
                    tbody
                      tr
                        td.td-c01(data-aos="fade-down") RP-001
                        td.td-c01(data-aos="fade-down") Filtro de aceite
                        td.td-c01(data-aos="fade-down") 10
                        td.td-c01(data-aos="fade-down") 5
                        td.td-c01(data-aos="fade-down") 3
                        td.td-c01(data-aos="fade-down") 12
                      tr
                        td(data-aos="fade-down") RP-002
                        td(data-aos="fade-down") Filtro de aire
                        td(data-aos="fade-down") 8
                        td(data-aos="fade-down") 4
                        td(data-aos="fade-down") 2
                        td(data-aos="fade-down") 10
                      tr
                        td.td-c01(data-aos="fade-down") RP-003
                        td.td-c01(data-aos="fade-down") Correa de transmisión
                        td.td-c01(data-aos="fade-down") 6
                        td.td-c01(data-aos="fade-down") 2
                        td.td-c01(data-aos="fade-down") 3
                        td.td-c01(data-aos="fade-down") 5
                      tr
                        td(data-aos="fade-down") RP-004
                        td(data-aos="fade-down") Rodamiento
                        td(data-aos="fade-down") 12
                        td(data-aos="fade-down") 0
                        td(data-aos="fade-down") 4
                        td(data-aos="fade-down") 8
          .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
            figure
              img(src='@/assets/curso/temas/t3/img111.jpg', alt='')
          .col.col-lg-7.col-12.order-lg-2.order-2
            p.mb-3 La existencia actual se determina mediante la siguiente operación:
            .tarjeta.tarjeta--blanca.p-4.mb-4
              p.mb-0 <strong>Existencia actual = Existencia inicial + Entradas – Salidas</strong> 
            .cajon.cajon.color-secundario.p-4.mb-0
              p.mb-0 Por ejemplo, para el filtro de aceite se tienen 10 unidades iniciales, ingresan 5 y se utilizan 3. Por tanto, quedan disponibles 12 unidades. 
    p.mb-4 Además de registrar los movimientos, es posible utilizar indicadores que faciliten el análisis de las existencias y la toma de decisiones:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
        LineaTiempoD.color-acento-botones.especial
          .row(numero="1" titulo="Nivel de existencias")
            .col-12.mb-4.mb-md-0
              p.mb-0 Cantidad disponible de cada elemento en el inventario.
          .row(numero="2" titulo="Rotación de inventario")
            .col-12.mb-4.mb-md-0
              p.mb-0 Permite conocer la frecuencia con la que se utilizan o reemplazan los elementos durante un periodo.
          .row(numero="3" titulo="Punto de reposición")
            .col-12.mb-4.mb-md-0
              p.mb-0 Nivel de existencias a partir del cual se debe gestionar una nueva adquisición para evitar faltantes.
          .row(numero="4" titulo="Tiempo de reposición")
            .col-12.mb-4.mb-md-0
              p.mb-0 Periodo que transcurre desde que se solicita un elemento hasta que se recibe.
          .row(numero="5" titulo="Exactitud del inventario")
            .col-12.mb-4.mb-md-0
              p.mb-0 Permite comparar las cantidades registradas con las existencias físicas.
      .col-lg-6.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img112.jpg', alt='')
    p.mb-0 La gestión de inventarios contribuye a mantener la disponibilidad de herramientas, insumos y repuestos, optimizar los recursos y reducir los retrasos en las actividades de mantenimiento. Su aplicación requiere registros confiables, verificaciones periódicas y mecanismos de reposición que respondan a las necesidades de la maquinaria agrícola.
    separador
    #t_3_9.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.9 Gestión y almacenamiento de archivos digitales
    .row.justify-content-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img113.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-2.order-2
        .cajon.cajon.c02.color-primario.px-4.py-3.mb-4
          p.mb-0 La gestión y el almacenamiento de archivos digitales comprenden las actividades de creación, organización, clasificación, identificación, conservación, consulta y protección de documentos electrónicos relacionados con el mantenimiento de maquinaria agrícola. Su finalidad es facilitar el acceso a la información, evitar la pérdida de registros y mantener disponibles los documentos necesarios para planear, ejecutar y evaluar las intervenciones.
        p.mb-4(data-aos="fade-down") En los talleres y organizaciones dedicadas al mantenimiento se generan diferentes archivos digitales, como manuales técnicos, órdenes de trabajo, informes, fotografías de los componentes, registros de inventario, hojas de cálculo y reportes de fallas. Estos documentos deben organizarse mediante criterios que permitan identificarlos y recuperarlos fácilmente cuando se requieran.
        p.mb-0 Los archivos digitales pueden presentarse en diferentes formatos, según la información que contienen y su finalidad:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 17.
          span Tipos de archivos digitales utilizados en el mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Tipo de archivo
                th(data-aos="fade-down")(style= "width: 40%") Formato o extensión
                th(data-aos="fade-down")(style= "width: 40%") Aplicación en el mantenimiento
            tbody
              tr
                td.td-c01(data-aos="fade-down") Documentos de texto
                td.td-c01(data-aos="fade-down") DOCX, PDF, TXT
                td.td-c01(data-aos="fade-down") Elaboración de informes, procedimientos, órdenes de trabajo y registros técnicos.
              tr
                td(data-aos="fade-down") Hojas de cálculo
                td(data-aos="fade-down") XLSX, CSV
                td(data-aos="fade-down") Control de inventarios, registro de actividades, seguimiento de costos y programación del mantenimiento.
              tr
                td.td-c01(data-aos="fade-down") Imágenes
                td.td-c01(data-aos="fade-down") JPG, PNG
                td.td-c01(data-aos="fade-down") Registro fotográfico de componentes, daños, fallas y condiciones de la maquinaria.
              tr
                td(data-aos="fade-down") Archivos de presentación
                td(data-aos="fade-down") PPTX, PDF
                td(data-aos="fade-down") Elaboración de informes visuales y socialización de resultados de mantenimiento.
              tr
                td.td-c01(data-aos="fade-down") Archivos de planos y diseños
                td.td-c01(data-aos="fade-down") DWG, DXF
                td.td-c01(data-aos="fade-down") Consulta de planos, diagramas y diseños técnicos cuando se dispone de ellos.
              tr
                td(data-aos="fade-down") Archivos comprimidos
                td(data-aos="fade-down") ZIP, RAR
                td(data-aos="fade-down") Agrupación de documentos y archivos para facilitar su almacenamiento y transferencia.
    p Para facilitar la consulta de la información, los archivos deben organizarse mediante una estructura de carpetas y subcarpetas que responda a las necesidades del área de mantenimiento. Una alternativa consiste en clasificarlos por equipo, sistema, tipo de documento o periodo de intervención.
    p.mb-4 Por ejemplo, la información de un tractor puede organizarse de la siguiente manera:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col-lg-10.col-12
        .titulo-sexto.color-acento-contenido
          h5 Figura 1.
          span Estructura de organización de archivos
      .row.justify-content-center
        .col-10
          figure.desktop
            img(src='@/assets/curso/temas/t3/img114.svg', alt='La figura 1 representa una estructura de carpetas digitales para organizar la información del mantenimiento de maquinaria agrícola. Incluye una carpeta principal, una subcarpeta para el tractor modelo X y seis categorías: manuales técnicos, órdenes de trabajo, registros de mantenimiento, informes y reportes de fallas, fotografías de intervenciones e inventario de repuestos e insumos.')
      .col-12.mb-0
        figure.movil
          img(src='@/assets/curso/temas/t3/img115.svg', alt='La figura 1 representa una estructura de carpetas digitales para organizar la información del mantenimiento de maquinaria agrícola. Incluye una carpeta principal, una subcarpeta para el tractor modelo X y seis categorías: manuales técnicos, órdenes de trabajo, registros de mantenimiento, informes y reportes de fallas, fotografías de intervenciones e inventario de repuestos e insumos.')
    p.mb-4 Esta estructura puede adaptarse según la cantidad de equipos y los procedimientos establecidos por la organización. También es importante utilizar nombres descriptivos para identificar los archivos. Por ejemplo:
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .row.justify-content-center.align-items-center
          .tarjeta.tarjeta.c04.px-4.py-3.mb-0
            .tarjeta.tarjeta--blanca.px-4.py-2.mb-4
              p.mb-0.text-bold.text-center 2026-11-19_Orden-trabajo_Tractor-01.pdf
            p.mb-0.text-center Este nombre permite reconocer la fecha, el tipo de documento y el equipo al que corresponde.
    p.mb-4 La gestión de archivos digitales requiere establecer prácticas que permitan mantener la información organizada, actualizada y protegida. Entre las principales acciones se encuentran:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t3/img116.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img117.svg", alt="").img100.m-auto
                  h4.text-center Identificar los documento
                  p.text-center Reconocer qué archivos se generan durante las actividades de mantenimiento y cuál es su finalidad.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img118.svg", alt="").img100.m-auto
                  h4.text-center Clasificar la información
                  p.text-center Agrupar los documentos según el equipo, el sistema intervenido, el tipo de archivo o la fecha.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img119.svg", alt="").img100.m-auto
                  h4.text-center Asignar nombres descriptivos
                  p.text-center Utilizar nombres claros y criterios uniformes para facilitar la identificación y búsqueda de los documentos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img120.svg", alt="").img100.m-auto
                  h4.text-center Organizar carpetas
                  p.text-center Crear directorios y subdirectorios que permitan mantener una estructura lógica de almacenamiento.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img121.svg", alt="").img100.m-auto
                  h4.text-center Almacenar los archivos
                  p.text-center Guardar los documentos en equipos informáticos, servidores o plataformas de almacenamiento digital autorizadas.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img122.svg", alt="").img100.m-auto
                  h4.text-center Controlar las versiones
                  p.text-center Identificar las modificaciones realizadas y conservar la versión vigente de los documentos, evitando confusiones entre archivos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img123.svg", alt="").img100.m-auto
                  h4.text-center Realizar copias de seguridad
                  p.text-center Conservar copias de la información en ubicaciones diferentes para facilitar su recuperación ante pérdidas o daños.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img124.svg", alt="").img100.m-auto
                  h4.text-center Proteger la información
                  p.text-center Establecer permisos de acceso, contraseñas y mecanismos de seguridad para evitar modificaciones, eliminación o consulta no autorizada.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t3/img125.svg", alt="").img100.m-auto
                  h4.text-center Actualizar y depurar los archivos
                  p.text-center Revisar periódicamente la información, mantener los documentos vigentes y aplicar los criterios de conservación documental establecidos por la organización.
    p.mb-4 Existen diferentes herramientas que permiten almacenar, organizar, compartir y consultar archivos digitales. Su selección depende de los recursos tecnológicos, las necesidades de almacenamiento y las políticas de seguridad de la organización. Las más usadas son:
    .row.justify-content-center.mb-4
      .col-lg-3.col-12.mb-lg-0.mb-4
        figure.mb-0
          img(src='@/assets/curso/temas/t3/img126.png', alt='') 
        .cajon.c07.p-4.mb-4
          h5.mb-0 Google Drive
      .col-lg-3.col-12.mb-lg-0.mb-4
        figure.mb-0
          img(src='@/assets/curso/temas/t3/img127.png', alt='') 
        .cajon.c07.p-4.mb-4
          h5.mb-0 Microsoft OneDrive
      .col-lg-3.col-12.mb-lg-0.mb-4
        figure.mb-0
          img(src='@/assets/curso/temas/t3/img128.png', alt='') 
        .cajon.c07.p-4.mb-4
          h5.mb-0 Dropbox
      .col-lg-3.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t3/img129.png', alt='') 
        .cajon.c07.p-4.mb-4
          h5.mb-0 Microsoft SharePoint
    .row.justify-content-center.mb-4
      .cajon.c02.px-4.py-4.h-100.w-100.d-flex.align-items-center
        .row.justify-content-center.align-items-center
          p La información relacionada con el mantenimiento debe conservarse bajo condiciones que garanticen su disponibilidad, integridad y confidencialidad. Para ello, se recomienda:
          .col.col-lg-3.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
            figure
              img(src='@/assets/curso/temas/t3/img130.svg', alt='')
          .col.col-lg-9.col-12.order-lg-1.order-2
            .tarjeta.tarjeta--blanca.p-4
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Realizar copias de seguridad de manera periódica.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Utilizar contraseñas seguras y mecanismos de autenticación.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Asignar permisos de consulta y modificación según las responsabilidades del personal.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Evitar almacenar documentos institucionales en dispositivos o cuentas personales no autorizadas.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Mantener actualizados los programas de seguridad y protección informática.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Verificar que las copias de seguridad puedan recuperarse cuando sea necesario.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Aplicar los tiempos de conservación y las disposiciones documentales establecidas por la organización.
    p.mb-0 La gestión y el almacenamiento de archivos digitales permiten mantener organizada la información técnica, facilitar su consulta y conservar los registros generados durante las intervenciones. Su aplicación contribuye a mejorar el seguimiento del mantenimiento, respaldar las decisiones y garantizar la disponibilidad de documentos necesarios para la gestión de la maquinaria agrícola.
    separador
    #t_3_10.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.10 Identificación y detección de fallas en el proceso de mantenimiento
    figure.mb-0
      img(src='@/assets/curso/temas/t3/img131.png', alt='') 
    .cajon.c01.p-4.mb-4
      p.mb-0 La identificación y detección de fallas consiste en reconocer anomalías que afectan el funcionamiento de la maquinaria agrícola o de sus componentes. Este proceso permite determinar cuándo un equipo requiere revisión o intervención y facilita la toma de decisiones para evitar daños mayores y paradas imprevistas.
    p.mb-4 Las fallas pueden manifestarse mediante ruidos inusuales, vibraciones, fugas de fluidos, sobrecalentamiento, pérdida de potencia, dificultades de arranque o disminución del rendimiento. Para identificarlas, se utilizan diferentes métodos y recursos:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .tarjeta--container.row
          .col-xl.col-lg-6.tarjeta.tarjeta.c03.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t3/img132.svg', alt='')(style="width: 90%")
            h4.text-center Inspección visual
            br
            p Permite reconocer daños, desgaste, fugas, conexiones sueltas y otras anomalías.
          .col-xl.col-lg-6.tarjeta.tarjeta.c01.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t3/img133.svg', alt='')(style="width: 90%")
            h4.text-center Escucha y observación del funcionamiento
            p Facilita detectar ruidos, vibraciones o comportamientos diferentes a los habituales.
          .col-xl.col-lg-6.tarjeta.tarjeta.c02.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t3/img134.svg', alt='')(style="width: 90%")
            h4.text-center Instrumentos de medición
            p Permiten comprobar parámetros como presión, temperatura, voltaje y continuidad eléctrica.
          .col-xl.col-lg-6.tarjeta.tarjeta.c04.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t3/img135.svg', alt='')(style="width: 90%")
            h4.text-center Equipos de diagnóstico
            br
            p Facilitan la lectura de códigos de error y la revisión de determinados sistemas electrónicos.
          .col-xl.col-lg-6.tarjeta.tarjeta.c05.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t3/img136.svg', alt='')(style="width: 90%")
            h4.text-center Consulta de registros
            br
            p Permite revisar antecedentes de mantenimiento y fallas presentadas anteriormente.
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.c02.color-primario.px-4.py-4.mb-0
          p.mb-0 Durante este proceso es importante registrar la anomalía identificada, el componente afectado, las condiciones en que se presenta y los resultados de las inspecciones o mediciones realizadas.
    p.mb-0 La detección oportuna de fallas facilita la programación de las intervenciones, contribuye a conservar la maquinaria en condiciones adecuadas y proporciona información para el análisis de sus causas y la definición de acciones correctivas.
</template>
<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>
<style lang="sass"></style>
