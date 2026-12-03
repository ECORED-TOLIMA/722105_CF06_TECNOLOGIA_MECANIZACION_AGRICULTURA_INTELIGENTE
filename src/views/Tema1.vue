<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Gestión ambiental del mantenimiento de maquinaria agrícola
    p.mb-4 Las actividades de mantenimiento de maquinaria agrícola generan residuos y pueden ocasionar impactos en el ambiente cuando no se realizan bajo condiciones adecuadas de manejo y control. Durante estas labores se utilizan aceites, lubricantes, combustibles, filtros, baterías, productos de limpieza y otros materiales que requieren procedimientos específicos para evitar la contaminación del suelo, el agua y el aire.
    .bloque-texto-g.bl01.p-3.p-sm-4.p-md-5.mb-0
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/img01.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La gestión ambiental comprende las acciones orientadas a prevenir, controlar y reducir los efectos que estas actividades pueden generar en el entorno. Para ello, es necesario reconocer la normativa aplicable, identificar y clasificar los residuos, establecer condiciones apropiadas para su almacenamiento y disposición, y gestionar los riesgos ambientales asociados con el mantenimiento.
        br
        br
        p.mb-0 El conocimiento y la aplicación de estas medidas contribuyen al desarrollo de prácticas responsables en los talleres y espacios destinados al mantenimiento de maquinaria agrícola, favoreciendo el cumplimiento de las disposiciones ambientales y la protección de los recursos naturales.
    separador
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Normativa ambiental aplicable al mantenimiento de maquinaria agrícola
    .row.justify-content-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t1/img02.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        .cajon.cajon.color-secundario.px-4.py-2.mb-4
          p.mb-0 Las actividades de mantenimiento de maquinaria agrícola deben desarrollarse de acuerdo con las disposiciones ambientales que buscan prevenir la contaminación, promover el uso responsable de los recursos naturales y garantizar el manejo adecuado de los residuos generados. Estas disposiciones establecen responsabilidades para quienes realizan actividades de mantenimiento y manipulan sustancias como aceites, lubricantes, combustibles y productos químicos.
        p.mb-4(data-aos="fade-down") En Colombia, la gestión ambiental relacionada con estas actividades se fundamenta en normas que regulan la protección del ambiente, la gestión integral de residuos y el manejo de residuos peligrosos. Su aplicación permite orientar prácticas como la separación de residuos, el almacenamiento seguro, la entrega a gestores autorizados y la prevención de vertimientos o emisiones contaminantes.
        .cajon.cajon.c01.px-4.py-3
          p.mb-0 En Colombia, la normativa ambiental establece las disposiciones que deben tenerse en cuenta durante el mantenimiento de maquinaria agrícola, especialmente en las actividades que generan residuos, utilizan sustancias químicas o pueden ocasionar contaminación del suelo, el agua y el aire.
    p.mb-4 Estas normas orientan la prevención de impactos ambientales y determinan las responsabilidades de las personas y organizaciones que generan residuos. Entre las principales disposiciones relacionadas con estas actividades se encuentran las siguientes:
    .row.align-items-center.mb-4
      .col-lg-11.col-12
        LineaTiempoE.color-secundario
          .row(titulo="1991")
            .col-lg-2
              figure
                img(src='@/assets/curso/temas/t1/img03.svg', alt='')
            .col-lg-10.mb-4.mb-lg-0
              h4 Constitución Política de Colombia de 1991
              p Los artículos 79 y 80 reconocen el derecho a gozar de un ambiente sano y establecen el deber del Estado de proteger los recursos naturales, prevenir el deterioro ambiental y controlar los factores que puedan ocasionar contaminación. Estos principios constituyen la base para desarrollar prácticas responsables durante el mantenimiento de maquinaria agrícola.
          .row(titulo="1993")
            .col-lg-2
              figure
                img(src='@/assets/curso/temas/t1/img04.svg', alt='')
            .col-lg-10.mb-4.mb-lg-0
              h4 Ley 99 de 1993
              p Organiza el Sistema Nacional Ambiental (SINA) y establece los principios generales de la política ambiental colombiana. Define responsabilidades institucionales para la protección de los recursos naturales y la prevención del deterioro ambiental. Su aplicación se relaciona con el cumplimiento de las disposiciones establecidas por las autoridades ambientales.
          .row(titulo="2008")
            .col-lg-2
              figure
                img(src='@/assets/curso/temas/t1/img05.svg', alt='')
            .col-lg-10.mb-4.mb-lg-0
              h4 Ley 1252 de 2008
              p Establece disposiciones prohibitivas en materia ambiental relacionadas con los residuos y desechos peligrosos. Define responsabilidades para los generadores respecto a su manejo integral, almacenamiento, transporte, aprovechamiento, tratamiento y disposición final. En el mantenimiento agrícola se relaciona con residuos como aceites lubricantes usados, materiales contaminados con sustancias peligrosas y otros desechos que presenten características de peligrosidad.
          .row(titulo="2015")
            .col-lg-2
              figure
                img(src='@/assets/curso/temas/t1/img06.svg', alt='')
            .col-lg-10.mb-4.mb-lg-0
              h4 Decreto 1076 de 2015
              p Expide el Decreto Único Reglamentario del Sector Ambiente y Desarrollo Sostenible. En su título sobre residuos peligrosos establece disposiciones para prevenir su generación y regular su manejo. Entre las responsabilidades del generador se encuentran identificar las características de peligrosidad, reducir la generación de residuos y garantizar su gestión integral. Este decreto ha recibido modificaciones posteriores, entre ellas las introducidas en 2026 por el Decreto 766.
          .row(titulo="2019")
            .col-lg-2
              figure
                img(src='@/assets/curso/temas/t1/img07.svg', alt='')
            .col-lg-10.mb-4.mb-lg-0
              h4 Resolución 2184 de 2019
              p Adopta el código de colores para la separación de residuos sólidos aprovechables, no aprovechables y orgánicos aprovechables en la fuente. Establece los siguientes colores: blanco (residuos aprovechables: plástico, vidrio, metales, papel y cartón.), negro (residuos no aprovechables.) y verde (residuos orgánicos aprovechables.). Este código facilita la separación de los residuos ordinarios generados en los talleres y espacios de mantenimiento. Es importante aclarar que los residuos peligrosos requieren recipientes, identificación y condiciones de manejo específicas; no deben depositarse en estos contenedores convencionales.
          .row(titulo="2023")
            .col-lg-2
              figure
                img(src='@/assets/curso/temas/t1/img08.svg', alt='')
            .col-lg-10.mb-4.mb-lg-0
              h4 Resolución 839 de 2023
              p Establece disposiciones relacionadas con el Registro Único Ambiental (RUA) y el reporte de información ambiental. A partir de 2026, los establecimientos que no pertenecen al sector manufacturero y que están obligados a reportar como generadores de residuos peligrosos deben realizar el reporte mediante el RUA, de acuerdo con las condiciones establecidas en esta resolución. 
    .row.justify-content-center.mb-4
      .col-lg-10.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center En un taller de mantenimiento de maquinaria agrícola, estas disposiciones se reflejan en prácticas como las siguientes:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img09.svg' alt='AvatarTop')
          h4.text-center Separación de residuos
          p.text-center Clasificar los materiales aprovechables, no aprovechables y peligrosos desde el lugar donde se generan.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img10.svg' alt='AvatarTop')
          h4.text-center Manejo de aceites usados
          p.text-center Recolectar los lubricantes retirados del motor y otros sistemas en recipientes adecuados, evitando derrames y mezclas con otros residuos.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img11.svg' alt='AvatarTop')
          h4.text-center Control de sustancias contaminantes
          p.text-center Prevenir que combustibles, lubricantes y productos químicos lleguen al suelo, las fuentes de agua o los sistemas de drenaje.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img12.svg' alt='AvatarTop')
          h4.text-center Gestión de residuos peligrosos
          p.text-center Identificar los residuos, almacenarlos de manera segura y entregarlos a gestores autorizados cuando corresponda.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img13.svg' alt='AvatarTop')
          h4.text-center Conservación de registros
          p.text-center Documentar las cantidades generadas y las operaciones de manejo y entrega de residuos, de acuerdo con las obligaciones aplicables.
    p.mb-0 Por tanto, antes de realizar una actividad de mantenimiento, es necesario identificar los residuos que pueden generarse y establecer las medidas para su manejo, de acuerdo con sus características y las disposiciones ambientales vigentes.
    separador
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Gestión y clasificación de residuos
    .row.justify-content-center.mb-4
      .col.col-lg-5.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t1/img14.jpg', alt='')
      .col.col-lg-7.col-12.order-lg-1.order-2
        p.mb-3(data-aos="fade-down") Las actividades de mantenimiento de maquinaria agrícola generan diferentes tipos de residuos que deben identificarse, separarse y manejarse de acuerdo con sus características. Entre ellos se encuentran piezas metálicas, empaques, cartón, envases, filtros usados, aceites lubricantes, baterías y materiales contaminados con sustancias químicas.
        .cajon.cajon.color-secundario.px-4.py-3.mb-3
          p.mb-0 La gestión integral de residuos comprende las acciones que se desarrollan desde su generación hasta su aprovechamiento, tratamiento o disposición final. Su propósito es reducir la cantidad de desechos, recuperar los materiales que pueden reincorporarse a otros procesos y evitar la contaminación del suelo, el agua y el aire.
        p.mb-0 Una adecuada gestión comienza con la identificación y clasificación de los residuos en el lugar donde se generan. Esta separación facilita su almacenamiento, recolección y posterior aprovechamiento o entrega a los gestores correspondientes. 
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t1/img15.svg', alt='')
      .col.col-lg-11.col-12.order-lg-2.order-2
        .cajon.cajon.c01.px-4.py-3
          p.mb-0(data-aos="fade-down") Los residuos generados durante las actividades de mantenimiento pueden clasificarse de acuerdo con sus características y posibilidades de aprovechamiento. Para su manejo, es importante diferenciar los residuos no peligrosos de los residuos peligrosos.
    .row.align-items-center.mb-4(data-aos="flip-down")
      .col-auto.pe-0(style="z-index:2")
        figure
          img(src='@/assets/curso/ico.svg', style="width: 57px" ,alt='').m-auto
      .col-lg-auto.col-9.titulo01(style="z-index:1")
        .p-3
          h3.mb-0.ms-2 Residuos no peligrosos
    p.mb-4 Son aquellos que no presentan características de peligrosidad y que pueden clasificarse según sus posibilidades de aprovechamiento o disposición. En el mantenimiento de maquinaria agrícola se pueden encontrar los siguientes:
    .row.mb-4
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img16.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Aprovechables
              p.mb-0.text-center Materiales que pueden reincorporarse a procesos productivos mediante actividades de reutilización o reciclaje, como papel, cartón, plástico, vidrio y piezas metálicas que no estén contaminadas con sustancias peligrosas.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img17.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center No aprovechables
              p.mb-0.text-center Residuos que, por sus características o condiciones, no pueden recuperarse mediante los procesos habituales de aprovechamiento, como algunos empaques y materiales contaminados que no presentan características de peligrosidad.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img18.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Orgánicos aprovechables
              p.mb-0.text-center Residuos biodegradables que pueden transformarse mediante procesos como el compostaje, por ejemplo, restos de alimentos generados en las áreas de descanso del personal.
    .row.align-items-center.mb-4(data-aos="flip-down")
      .col-auto.pe-0(style="z-index:2")
        figure
          img(src='@/assets/curso/ico.svg', style="width: 57px" ,alt='').m-auto
      .col-lg-auto.col-9.titulo01(style="z-index:1")
        .p-3
          h3.mb-0.ms-2 Residuos peligrosos
    p Son aquellos que, por sus características corrosivas, reactivas, explosivas, tóxicas, inflamables, infecciosas o radiactivas, pueden representar riesgos para la salud humana y el ambiente. En el mantenimiento de maquinaria agrícola pueden generarse aceites usados, filtros contaminados con lubricantes, baterías, envases con residuos de sustancias químicas y materiales impregnados con combustibles. Su clasificación debe realizarse considerando la normativa aplicable y las características del residuo.
    p.mb-4 En Colombia, la Resolución 2184 de 2019 establece un código de colores para facilitar la separación de residuos sólidos no peligrosos desde la fuente:
    .row.justify-content-center.mb-0
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t1/img19.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Blanco
              p.mb-0(data-aos="fade-down") Residuos aprovechables.
              br
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t1/img20.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Negro
              p.mb-0(data-aos="fade-down") Residuos no aprovechables. 
              br
      .col.col-lg-4.col-12.mb-4
        .cajon.cajon.c02.p-4
          .row.justify-content-center.align-items-center
            .col.col-lg-3.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t1/img21.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              h4 Verde
              p.mb-0(data-aos="fade-down") Residuos orgánicos aprovechables.
              br
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.color-secundario.p-4
          p.mb-0 Este código facilita la identificación de los residuos y su separación en los puntos de generación. Es importante tener presente que los residuos peligrosos no deben depositarse en estos recipientes convencionales, sino manejarse de manera diferenciada, de acuerdo con sus características y las disposiciones ambientales aplicables. 
    p.mb-4 La siguiente tabla relaciona algunos residuos que pueden generarse durante las actividades de mantenimiento y su clasificación general:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 1.
          span Ejemplos de residuos generados en el mantenimiento de maquinaria agrícola
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 34%") Actividad de mantenimiento
                th(data-aos="fade-down")(style= "width: 33%") Residuo generado
                th(data-aos="fade-down")(style= "width: 33%") Clasificación
            tbody
              tr
                td.td-c01(data-aos="fade-down") Cambio de aceite del motor
                td.td-c01(data-aos="fade-down") Aceite lubricante usado.
                td.td-c01(data-aos="fade-down") Peligroso.
              tr
                td(data-aos="fade-down") Sustitución del filtro de aceite
                td(data-aos="fade-down") Filtro impregnado de aceite.
                td(data-aos="fade-down") Peligroso.
              tr
                td.td-c01(data-aos="fade-down") Cambio de batería
                td.td-c01(data-aos="fade-down") Batería usada.
                td.td-c01(data-aos="fade-down") Peligroso, según sus componentes y características.
              tr
                td(data-aos="fade-down") Limpieza de componentes
                td(data-aos="fade-down") Trapos o materiales contaminados con sustancias peligrosas.
                td(data-aos="fade-down") Peligroso.
              tr
                td.td-c01(data-aos="fade-down") Reemplazo de piezas metálicas limpias
                td.td-c01(data-aos="fade-down") Partes metálicas.
                td.td-c01(data-aos="fade-down") Aprovechable.
              tr
                td(data-aos="fade-down") Desempaque de repuestos
                td(data-aos="fade-down") Cartón y plástico limpios.
                td(data-aos="fade-down") Aprovechable.
              tr
                td.td-c01(data-aos="fade-down") Actividades administrativas
                td.td-c01(data-aos="fade-down") Papel y cartón limpios.
                td.td-c01(data-aos="fade-down") Aprovechable.
              tr
                td(data-aos="fade-down") Limpieza de zonas comunes
                td(data-aos="fade-down") Residuos orgánicos de alimentos.
                td(data-aos="fade-down") Orgánico aprovechable.
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t1/img22.svg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        .cajon.cajon.c01.px-4.py-3
          p.mb-0(data-aos="fade-down") La clasificación de cada residuo debe verificarse según su composición, contaminación y características de peligrosidad. No basta con identificar el material del que está hecho.
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Para garantizar un manejo adecuado, se deben considerar las siguientes etapas:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t1/img23.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img24.svg", alt="").img100.m-auto
                  h4.text-center Generación
                  p.text-center Identificación de los residuos que se producen durante las actividades de mantenimiento.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img25.svg", alt="").img100.m-auto
                  h4.text-center Separación en la fuente
                  p.text-center Clasificación de los residuos desde el lugar donde se originan, evitando mezclarlos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img26.svg", alt="").img100.m-auto
                  h4.text-center Recolección
                  p.text-center Traslado de los residuos desde los puntos de generación hacia las áreas destinadas para su almacenamiento.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img27.svg", alt="").img100.m-auto
                  h4.text-center Almacenamiento temporal
                  p.text-center Ubicación de los residuos en recipientes o espacios adecuados, de acuerdo con sus características.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img28.svg", alt="").img100.m-auto
                  h4.text-center Aprovechamiento o tratamiento
                  p.text-center Recuperación de materiales que pueden reutilizarse o reciclarse, o aplicación de procesos para reducir la peligrosidad de determinados residuos.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img29.svg", alt="").img100.m-auto
                  h4.text-center Disposición final
                  p.text-center Entrega o traslado de los residuos que no pueden aprovecharse a los sistemas o instalaciones autorizados para su disposición.
    p.mb-4 Estas etapas permiten organizar el manejo de los residuos y reducir los efectos ambientales asociados con las actividades de mantenimiento. En el caso de los residuos peligrosos, el generador debe garantizar su gestión integral y conservar la documentación que permita respaldar su manejo.
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-12.col-lg-6.mb-lg-0.mb-4.d-flex.order-lg-2.order-1
        figure.w-100.d-flex.align-items-center
          img.w-100(src='@/assets/curso/temas/t1/img30.svg', alt='')
      .col-12.col-lg-6.d-flex.order-lg-1.order-2
        .cajon.c03.p-4.w-100.d-flex.align-items-center
          p.mb-0 Por ejemplo, durante el cambio de aceite de un tractor se genera aceite usado y un filtro impregnado de lubricante. Estos residuos deben recolectarse por separado, evitar su contacto con el suelo y el agua, y mantenerse en condiciones seguras para su posterior entrega a un gestor autorizado. Al mismo tiempo, los empaques limpios de los filtros o repuestos pueden separarse para su aprovechamiento, siempre que sus características lo permitan.
    p.mb-0 De esta manera, la clasificación y gestión de residuos se convierte en una práctica necesaria para desarrollar actividades de mantenimiento responsables, reducir la contaminación y cumplir las disposiciones ambientales.
    separador
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Características y manejo de residuos peligrosos
    p.mb-4 Durante las actividades de mantenimiento de maquinaria agrícola se generan residuos que, por sus características físicas, químicas o biológicas, pueden representar riesgos para la salud humana y el ambiente. Entre ellos se encuentran los aceites lubricantes usados, filtros contaminados, baterías, envases de productos químicos, combustibles y materiales impregnados con sustancias peligrosas.
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-lg-7.col-12.order-lg-2.order-2
        .cajon.c01.px-4.py-3.h-100.w-100
          p.mb-4 Estos residuos requieren un manejo diferenciado, debido a que una manipulación, almacenamiento o disposición inadecuados pueden ocasionar contaminación del suelo y las fuentes de agua, afectaciones a la salud y situaciones de riesgo, como incendios o reacciones químicas.
          .row.mb-0
            .col-lg-2.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t1/img32.svg', alt='')
            .col.col-10
              p.mb-0(data-aos="fade-down") Por esta razón, es necesario reconocer sus características de peligrosidad, identificar los residuos generados durante el mantenimiento y aplicar medidas que permitan controlar los riesgos asociados con su manejo.
      .col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-4
        figure
          img(src='@/assets/curso/temas/t1/img31.jpg', alt='')
    p.mb-4 De acuerdo con la normativa ambiental colombiana, los residuos peligrosos se identifican por presentar una o varias de las siguientes características:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img33.svg' alt='AvatarTop')
          h4.text-center Corrosividad
          p.text-center Capacidad de deteriorar materiales o tejidos vivos mediante reacciones químicas. Algunos productos utilizados en baterías y sustancias de limpieza pueden presentar esta característica.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img34.svg' alt='AvatarTop')
          h4.text-center Reactividad
          p.text-center Capacidad de reaccionar de manera peligrosa al entrar en contacto con otras sustancias, el agua o determinadas condiciones ambientales.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img35.svg' alt='AvatarTop')
          h4.text-center Explosividad
          p.text-center Posibilidad de generar una liberación repentina de energía, presión y gases bajo determinadas condiciones.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img36.svg' alt='AvatarTop')
          h4.text-center Toxicidad
          p.text-center Capacidad de producir efectos perjudiciales en los organismos vivos por exposición, inhalación, ingestión o contacto.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img37.svg' alt='AvatarTop')
          h4.text-center Inflamabilidad
          p.text-center Facilidad para encenderse y mantener la combustión ante una fuente de ignición. Algunos combustibles, disolventes y productos químicos presentan esta característica.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img38.svg' alt='AvatarTop')
          h4.text-center Infecciosidad
          p.text-center Presencia de agentes biológicos capaces de producir enfermedades. Puede presentarse en residuos que hayan estado en contacto con materiales biológicos contaminados.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img39.svg' alt='AvatarTop')
          h4.text-center Radiactividad
          p.text-center Propiedad de emitir radiaciones ionizantes. No es habitual en las actividades de mantenimiento agrícola, pero forma parte de las características de peligrosidad contempladas en la normativa.
    .row.justify-content-center.mb-4
      .col.col-lg-10
        .cajon.cajon.c06.p-4
          p.mb-0(data-aos="fade-down") Un residuo puede presentar más de una característica de peligrosidad, por lo que su identificación debe considerar la composición, la información de seguridad del producto y los criterios establecidos en la regulación aplicable.
    p.mb-4 En los talleres y espacios destinados al mantenimiento pueden generarse diferentes residuos peligrosos, dependiendo de las actividades realizadas y de los productos utilizados:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 2.
          span Residuos peligrosos generados en el mantenimiento de maquinaria agrícola
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Residuo
                th(data-aos="fade-down")(style= "width: 40%") Origen o actividad que lo genera
                th(data-aos="fade-down")(style= "width: 40%") Riesgo asociado
            tbody
              tr
                td.td-c01(data-aos="fade-down") Aceites lubricantes usados
                td.td-c01(data-aos="fade-down") Cambio de aceite del motor y otros sistemas.
                td.td-c01(data-aos="fade-down") Contaminación del suelo y el agua; exposición a sustancias nocivas.
              tr
                td(data-aos="fade-down") Filtros usados
                td(data-aos="fade-down") Sustitución de filtros de aceite y combustible.
                td(data-aos="fade-down") Contaminación por residuos de lubricantes o combustibles.
              tr
                td.td-c01(data-aos="fade-down") Baterías usadas
                td.td-c01(data-aos="fade-down") Sustitución de baterías del sistema eléctrico.
                td.td-c01(data-aos="fade-down") Presencia de sustancias corrosivas y componentes contaminantes.
              tr
                td(data-aos="fade-down") Envases contaminados
                td(data-aos="fade-down") Uso de lubricantes, combustibles y productos químicos.
                td(data-aos="fade-down") Exposición a sustancias peligrosas y contaminación ambiental.
              tr
                td.td-c01(data-aos="fade-down") Trapos y materiales absorbentes contaminados
                td.td-c01(data-aos="fade-down") Limpieza de derrames y componentes.
                td.td-c01(data-aos="fade-down") Exposición a sustancias tóxicas o inflamables.
              tr
                td(data-aos="fade-down") Solventes y productos de limpieza usados
                td(data-aos="fade-down") Limpieza de piezas y componentes.
                td(data-aos="fade-down") Toxicidad, inflamabilidad o contaminación ambiental, según su composición.
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t1/img40.svg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        .cajon.cajon.c01.px-4.py-3
          p.mb-0(data-aos="fade-down") La clasificación de cada residuo debe realizarse de acuerdo con sus características y composición. No todos los residuos de una misma categoría presentan necesariamente las mismas propiedades de peligrosidad.
    p.mb-4 El manejo de estos residuos comprende las acciones necesarias para evitar su liberación al ambiente y reducir los riesgos durante su recolección, almacenamiento, transporte, tratamiento y disposición final. Entre las principales medidas se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col-12.mb-md-0.order-lg-2.order-2.mb-lg-0
        .row.justify-content-center.mb-0
          .col.col-12
            AcordionA(tipo="b" clase-tarjeta="tarjeta tarjeta-c01")
              .row(titulo="Identificación y separación")
                .col-lg-6.col-12.mb-0.mb-md-0
                  ul.lista-ul.mb-0
                    li
                      i.lista-ul__vineta
                      | Identificar los residuos peligrosos generados durante cada actividad de mantenimiento.
                    li
                      i.lista-ul__vineta
                      | Consultar las etiquetas y las fichas de datos de seguridad de los productos utilizados.
                    li
                      i.lista-ul__vineta
                      | Separar los residuos peligrosos de los residuos aprovechables y no aprovechables.
                    li
                      i.lista-ul__vineta
                      | Evitar mezclar sustancias o residuos de características diferentes.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t1/img41.jpg', alt='')
              .row(titulo="Recolección y almacenamiento")
                .col-lg-6.col-12.mb-0.mb-md-0
                  ul.lista-ul.mb-0
                    li
                      i.lista-ul__vineta
                      | Utilizar recipientes compatibles con las características del residuo.
                    li
                      i.lista-ul__vineta
                      | Mantener los recipientes cerrados, identificados y en buen estado.
                    li
                      i.lista-ul__vineta
                      | Evitar el almacenamiento de aceites, combustibles y sustancias químicas en recipientes sin identificación.
                    li
                      i.lista-ul__vineta
                      | Disponer de áreas de almacenamiento protegidas de la lluvia y con condiciones que permitan controlar posibles derrames.
                    li
                      i.lista-ul__vineta
                      | Utilizar bandejas de contención cuando sea necesario para prevenir la dispersión de líquidos.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t1/img42.jpg', alt='')
              .row(titulo="Manipulación segura")
                .col-lg-6.col-12.mb-0.mb-md-0
                  ul.lista-ul.mb-0
                    li
                      i.lista-ul__vineta
                      | Consultar las fichas de datos de seguridad antes de manipular sustancias peligrosas.
                    li
                      i.lista-ul__vineta
                      | Utilizar los elementos de protección personal requeridos para cada actividad.
                    li
                      i.lista-ul__vineta
                      | Evitar el contacto directo con aceites usados, combustibles, solventes y otros productos químicos.
                    li
                      i.lista-ul__vineta
                      | No verter residuos peligrosos en desagües, fuentes de agua o directamente sobre el suelo.
                    li
                      i.lista-ul__vineta
                      | Mantener alejadas las fuentes de ignición de los residuos inflamables.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t1/img43.jpg', alt='')
              .row(titulo="Entrega y disposición final")
                .col-lg-6.col-12.mb-0.mb-md-0
                  ul.lista-ul.mb-0
                    li
                      i.lista-ul__vineta
                      | Entregar los residuos peligrosos a gestores autorizados, de acuerdo con las disposiciones ambientales aplicables.
                    li
                      i.lista-ul__vineta
                      | Verificar que el gestor cuente con las autorizaciones correspondientes para las actividades que realiza.
                    li
                      i.lista-ul__vineta
                      | Conservar los comprobantes, certificados y registros relacionados con la entrega y gestión de los residuos.
                    li
                      i.lista-ul__vineta
                      | Evitar la quema, el enterramiento o la disposición de estos residuos junto con los desechos ordinarios.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t1/img44.jpg', alt='')
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-12.col-lg-5.mb-lg-0.mb-4.d-flex.order-lg-1.order-1
        figure.w-100.d-flex.align-items-center
          img.w-100(src='@/assets/curso/temas/t1/img45.svg', alt='')
      .col-12.col-lg-7.d-flex.order-lg-2.order-2
        .cajon.c02.p-4.w-100.d-flex.align-items-center
          .w-100
            .row.align-items-center.mb-4(data-aos="flip-down")
              .col-auto.pe-0(style="z-index:2")
                figure
                  img(src='@/assets/curso/ico.svg', style="width: 57px", alt='').m-auto
              .col-lg-auto.col-9.titulo01(style="z-index:1")
                .p-3
                  h3.mb-0.ms-0 Ejemplo práctico de manejo del aceite lubricante usado
            p Durante el cambio de aceite del motor de un tractor agrícola se retira el lubricante que ha perdido parte de sus propiedades debido al uso. Este residuo debe recolectarse en un recipiente adecuado, resistente y compatible con el producto, evitando derrames durante la operación.
            p.mb-0 Posteriormente, el aceite usado se almacena temporalmente en un área acondicionada, identificada y protegida, hasta su entrega a un gestor autorizado. Los filtros retirados también deben manejarse de acuerdo con sus características y evitar que el aceite residual se libere al ambiente.
    p La gestión responsable de los residuos peligrosos permite prevenir la contaminación, proteger la salud de las personas y cumplir las disposiciones ambientales. Además, facilita el control de los residuos generados en los talleres y contribuye a desarrollar actividades de mantenimiento bajo criterios de responsabilidad ambiental.
    p.mb-0 Es importante recordar que los residuos peligrosos no deben mezclarse con los residuos ordinarios ni eliminarse mediante prácticas que puedan ocasionar daños al ambiente.
    separador
    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.4 Almacenamiento de residuos
    .row.justify-content-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-2.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t1/img46.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        .cajon.cajon.c02.color-primario.px-4.py-3.mb-2
          p.mb-0 El almacenamiento de residuos es una etapa de la gestión ambiental que consiste en conservar temporalmente los materiales generados durante las actividades de mantenimiento, en espacios y recipientes adecuados, hasta su aprovechamiento, tratamiento o entrega para disposición final.
        p.mb-3 En los talleres de mantenimiento de maquinaria agrícola se generan residuos como aceites lubricantes usados, filtros, baterías, envases de productos químicos, piezas metálicas, cartón y materiales contaminados con combustibles. Debido a sus características, estos materiales requieren condiciones específicas de almacenamiento para evitar derrames, mezclas inadecuadas, incendios y contaminación del entorno.
        .row.justify-content-center.align-items-center.mb-0
          .col.col-lg-2.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
            figure
              img(src='@/assets/curso/temas/t1/img47.svg', alt='')
          .col.col-lg-10.col-12.order-lg-2.order-2
            .cajon.cajon.c01.px-4.py-3
              p.mb-0(data-aos="fade-down") Los talleres deben disponer de espacios definidos para almacenar temporalmente los residuos, considerando su clasificación, cantidad y características. Estas áreas deben facilitar la recolección, manipulación y posterior entrega de los materiales.
    .row.justify-content-center.mb-4
      .col-lg-6.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Entre las condiciones que deben considerarse se encuentran:
    .row.mb-4
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img48.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Ubicación
              p.mb-0.text-center Seleccionar lugares que no interfieran con la circulación del personal ni con las actividades de mantenimiento.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img49.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Protección
              p.mb-0.text-center Disponer de cubiertas o espacios cerrados cuando se requiera proteger los residuos de la lluvia, el sol y otras condiciones ambientales.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img50.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Superficies
              p.mb-0.text-center Utilizar pisos impermeables y resistentes cuando se almacenen residuos líquidos o peligrosos, para facilitar la limpieza y prevenir la infiltración.
    .row.mb-4
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img51.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Ventilación
              p.mb-0.text-center Garantizar condiciones de ventilación adecuadas, especialmente cuando se almacenen sustancias que puedan generar vapores.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img52.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Control de acceso
              p.mb-0.text-center Restringir el ingreso de personas no autorizadas a las áreas de almacenamiento de residuos peligrosos.
      .col-md-6.col-lg.mb-5.mb-lg-0
        .tarjeta-avatar
          img(src='@/assets/curso/temas/t1/img53.svg' alt='')
          .tarjeta.c03
            .p-4
              h4.text-center Contención
              p.mb-0.text-center Disponer de bandejas o sistemas de contención para controlar posibles derrames de líquidos.
    p.mb-4 Los residuos deben depositarse en recipientes que respondan a sus características físicas y químicas. Estos deben encontrarse en buen estado, permanecer cerrados cuando corresponda y evitar fugas o dispersión de los materiales. A continuación, se presentan algunas condiciones de almacenamiento:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 3.
          span Recipientes y condiciones de almacenamiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Tipo de residuo
                th(data-aos="fade-down")(style= "width: 70%") Recipiente o condición de almacenamiento
            tbody
              tr
                td.td-c01(data-aos="fade-down") Aceites lubricantes usados
                td.td-c01(data-aos="fade-down") Recipientes resistentes, cerrados, compatibles con el producto y ubicados sobre sistemas de contención.
              tr
                td(data-aos="fade-down") Filtros usados
                td(data-aos="fade-down") Contenedores que eviten la liberación de aceite o combustible residual.
              tr
                td.td-c01(data-aos="fade-down") Baterías usadas
                td.td-c01(data-aos="fade-down") Recipientes o superficies estables, resistentes a posibles fugas y en áreas protegidas.
              tr
                td(data-aos="fade-down") Envases contaminados con productos químicos
                td(data-aos="fade-down") Contenedores identificados y separados según las características de los residuos.
              tr
                td.td-c01(data-aos="fade-down") Trapos y materiales absorbentes contaminados
                td.td-c01(data-aos="fade-down") Recipientes cerrados y compatibles con las sustancias presentes.
              tr
                td(data-aos="fade-down") Cartón, papel y plástico aprovechables
                td(data-aos="fade-down") Contenedores o espacios limpios y secos que faciliten su recuperación.
              tr
                td.td-c01(data-aos="fade-down") Residuos orgánicos aprovechables
                td.td-c01(data-aos="fade-down") Recipientes destinados para estos materiales, con condiciones que eviten la proliferación de vectores y malos olores.
    p La identificación de los recipientes y las áreas de almacenamiento permite reconocer los residuos, advertir sobre sus peligros y orientar su manipulación. Para ello, se deben utilizar etiquetas y señales visibles, legibles y acordes con las características de los materiales almacenados.
    p.mb-4 En el caso de los residuos peligrosos, la identificación debe permitir reconocer, según corresponda:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .tarjeta--container.row
          .col-xl.col-lg-6.tarjeta.tarjeta.c01.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t1/img54.svg', alt='')(style="width: 90%")
            h4.text-center Nombre del residuo            
            p Denominación del material almacenado.
          .col-xl.col-lg-6.tarjeta.tarjeta.c02.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t1/img55.svg', alt='')(style="width: 90%")
            h4.text-center Características de peligrosidad
            p Información sobre los peligros asociados, como inflamabilidad, toxicidad o corrosividad.
          .col-xl.col-lg-6.tarjeta.tarjeta.c04.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t1/img56.svg', alt='')(style="width: 90%")
            h4.text-center Fecha de almacenamiento            
            p Fecha en que se inicia el almacenamiento del residuo.
          .col-xl.col-lg-6.tarjeta.tarjeta.c05.p-4
            .row.justify-content-center.mb-3
              .col-lg-7.col-4
                figure(data-aos="fade-up")
                  img(src='@/assets/curso/temas/t1/img57.svg', alt='')(style="width: 90%")
            h4.text-center Área responsable            
            p Identificación del área o proceso que genera el residuo.
    .row.justify-content-center.mb-4
      .col.col-lg-10.col-12
        .cajon.cajon.color-secundario.p-4.mb-0
          p.mb-0 La señalización también puede incluir advertencias como “Material inflamable”, “Sustancia corrosiva” o “Acceso restringido”, según los riesgos presentes.
    p.mb-4 Las áreas destinadas al almacenamiento deben revisarse periódicamente para comprobar que los recipientes y las instalaciones se encuentren en condiciones adecuadas. Durante estas inspecciones se recomienda verificar:
    .row.justify-content-center.mb-4
      .col.col-lg-3.col-8.col-md-6order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t1/img58.svg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        .cajon.c02.px-4.py-3.h-100.w-100.d-flex.align-items-center
          ul.lista-ul--color.lista-ul.mb-0
            li 
              i.fas.fa-seedling
              p.mb-1 El estado físico de los recipientes y sus tapas.
            li 
              i.fas.fa-seedling
              p.mb-1 La legibilidad y permanencia de las etiquetas.
            li 
              i.fas.fa-seedling
              p.mb-1 La ausencia de fugas, derrames o mezclas de residuos incompatibles.
            li 
              i.fas.fa-seedling
              p.mb-1 El orden, la limpieza y la señalización de las áreas.
            li 
              i.fas.fa-seedling
              p.mb-1 La disponibilidad de elementos para atender posibles derrames.
            li 
              i.fas.fa-seedling
              p.mb-0 El cumplimiento de los tiempos y condiciones de almacenamiento establecidos en la normativa aplicable.
    .row.justify-content-center.align-items-stretch.mb-4.g-0
      .col-12.col-lg-5.mb-lg-0.mb-4.d-flex.order-lg-2.order-1
        figure.w-100.d-flex.align-items-center
          img.w-100(src='@/assets/curso/temas/t1/img59.svg', alt='')
      .col-12.col-lg-7.d-flex.order-lg-1.order-2
        .cajon.c02.p-4.w-100.d-flex.align-items-center
          .w-100
            .row.align-items-center.mb-4(data-aos="flip-down")
              .col-auto.pe-0(style="z-index:2")
                figure
                  img(src='@/assets/curso/ico.svg', style="width: 57px", alt='').m-auto
              .col-lg-auto.col-9.titulo01(style="z-index:1")
                .p-3
                  h3.mb-0.ms-0 Ejemplo práctico de manejo del aceite lubricante usado
            p.mb-0 Después de realizar el cambio de aceite del motor de un tractor, el lubricante retirado debe depositarse en un recipiente compatible, cerrado e identificado. Este se ubica en un área protegida, sobre una superficie impermeable y con un sistema de contención que permita controlar posibles fugas. Posteriormente, se coordina su entrega a un gestor autorizado.
    p.mb-0 Las condiciones y los tiempos máximos de almacenamiento deben verificarse según el tipo de residuo y la normativa aplicable. No todos los residuos se almacenan de la misma manera.
    separador
    #t_1_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.5 Disposición de residuos
    .bloque-texto-g.bl01.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/img60.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La disposición de residuos comprende las actividades mediante las cuales se determina el destino de los materiales generados durante el mantenimiento de maquinaria agrícola, de acuerdo con sus características y posibilidades de aprovechamiento, tratamiento o eliminación. Su adecuada gestión permite reducir la contaminación ambiental y evitar que los residuos sean abandonados, quemados o vertidos en lugares no autorizados.
    p No todos los residuos requieren el mismo tratamiento. Algunos pueden reincorporarse a procesos productivos mediante la reutilización o el reciclaje, mientras que otros necesitan tratamientos especiales o deben entregarse a gestores autorizados para su manejo y disposición final.
    p.mb-4 De acuerdo con sus características, los residuos pueden gestionarse mediante diferentes alternativas:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col-12.col-lg-8.mb-md-0.order-lg-2.order-2.mb-lg-0
        .row.justify-content-center.mb-0
          .col.col-12
            AcordionA(tipo="b" clase-tarjeta="tarjeta tarjeta-c01")
              .row(titulo="Reutilización")
                .col-12.mb-0.mb-md-0
                  p.mb-0 Consiste en utilizar nuevamente materiales o elementos que conservan condiciones adecuadas para cumplir una función, sin necesidad de transformarlos. Por ejemplo, algunos recipientes limpios pueden tener otros usos permitidos, siempre que no hayan contenido sustancias peligrosas.
              .row(titulo="Reciclaje")
                .col-12.mb-0.mb-md-0
                  p.mb-0 Permite transformar materiales aprovechables para incorporarlos como materia prima en nuevos procesos productivos. Algunos ejemplos son las piezas metálicas, el cartón, el papel y determinados plásticos limpios.
              .row(titulo="Aprovechamiento")
                .col-12.mb-0.mb-md-0
                  p.mb-0 Comprende actividades que permiten recuperar materiales o energía de los residuos, de acuerdo con sus características y las alternativas disponibles.
              .row(titulo="Tratamiento")
                .col-12.mb-0.mb-md-0
                  p.mb-0 Consiste en aplicar procesos físicos, químicos o biológicos para modificar las características de los residuos, reducir su peligrosidad o facilitar su gestión posterior.
              .row(titulo="Disposición final")
                .col-12.mb-0.mb-md-0
                  p.mb-0 Corresponde al confinamiento o depósito definitivo de los residuos en instalaciones autorizadas, cuando no es posible aprovecharlos o someterlos a otros tratamientos.
      .col-lg-4.col-6.order-lg-2.order-1
        figure
          img(src='@/assets/curso/temas/t1/img61.jpg', alt='')
    p.mb-4 En el mantenimiento de maquinaria agrícola, el destino de los residuos depende de su composición, estado y características de peligrosidad:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 4.
          span Gestión de residuos según su clasificación
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Tipo de residuo
                th(data-aos="fade-down")(style= "width: 70%") Alternativa de gestión o disposición
            tbody
              tr
                td.td-c01(data-aos="fade-down") Papel y cartón limpios
                td.td-c01(data-aos="fade-down") Entrega a procesos de reciclaje.
              tr
                td(data-aos="fade-down") Plásticos limpios y aprovechables
                td(data-aos="fade-down") Separación y entrega a gestores o sistemas de aprovechamiento.
              tr
                td.td-c01(data-aos="fade-down") Piezas metálicas sin contaminación
                td.td-c01(data-aos="fade-down") Recuperación y reciclaje como material metálico.
              tr
                td(data-aos="fade-down") Aceites lubricantes usados
                td(data-aos="fade-down") Entrega a gestores autorizados para su aprovechamiento o tratamiento.
              tr
                td.td-c01(data-aos="fade-down") Filtros contaminados con aceite o combustible
                td.td-c01(data-aos="fade-down") Entrega a gestores autorizados para su tratamiento o disposición.
              tr
                td(data-aos="fade-down") Baterías usadas
                td(data-aos="fade-down") Devolución a programas posconsumo o entrega a gestores autorizados, según corresponda.
              tr
                td.td-c01(data-aos="fade-down") Envases contaminados con productos químicos
                td.td-c01(data-aos="fade-down") Gestión mediante los sistemas o gestores autorizados correspondientes.
              tr
                td(data-aos="fade-down") Trapos y materiales absorbentes contaminados
                td(data-aos="fade-down") Entrega a gestores autorizados para su tratamiento o disposición final.
    p.mb-4 Las alternativas de gestión deben seleccionarse según las características del residuo y las autorizaciones del gestor. No todos los residuos pueden reciclarse ni reutilizarse.
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t1/img62.svg', alt='')
      .col.col-lg-11.col-12.order-lg-2.order-2
        .cajon.cajon.c02.color-primario.px-4.py-3.mb-0
          p.mb-0(data-aos="fade-down") Los residuos que requieren manejo especializado deben entregarse a empresas o gestores que cuenten con las autorizaciones ambientales correspondientes para desarrollar las actividades de recolección, transporte, almacenamiento, aprovechamiento, tratamiento o disposición final.
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Antes de realizar la entrega, es importante considerar las siguientes acciones:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
        LineaTiempoD.color-acento-botones.especial
          .row(numero="1" titulo="Identificación")
            .col-12.mb-4.mb-md-0
              p.mb-0 Determinar el tipo y la cantidad de residuos que serán entregados.
          .row(numero="2" titulo="Verificación")
            .col-12.mb-4.mb-md-0
              p.mb-0 Comprobar que el gestor esté autorizado para realizar las actividades correspondientes al residuo.
          .row(numero="3" titulo="Preparación")
            .col-12.mb-4.mb-md-0
              p.mb-0 Acondicionar los residuos para su recolección y transporte, de acuerdo con sus características.
          .row(numero="4" titulo="Entrega")
            .col-12.mb-4.mb-md-0
              p.mb-0 Realizar el traslado mediante los procedimientos establecidos y evitar la manipulación inadecuada.
          .row(numero="5" titulo="Documentación")
            .col-12.mb-4.mb-md-0
              p.mb-0 Conservar los comprobantes, certificados o soportes que acrediten la recepción y gestión de los residuos.
      .col-lg-4.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t1/img63.png', alt='')
    p.mb-4 La disposición incorrecta puede ocasionar contaminación ambiental y afectaciones a la salud. Entre las prácticas que deben evitarse se encuentran:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img64.svg' alt='AvatarTop')
          h4.text-center Vertimiento de aceites usados
          p.text-center Depositar lubricantes en el suelo, alcantarillas, canales o fuentes de agua.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img65.svg' alt='AvatarTop')
          h4.text-center Quema de residuos
          p.text-center Incinerar filtros, envases, plásticos o materiales contaminados sin autorización ni condiciones técnicas adecuadas.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img66.svg' alt='AvatarTop')
          h4.text-center Abandono de baterías
          p.text-center Dejar acumuladores usados en espacios abiertos donde puedan producirse fugas de sustancias contaminantes.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img67.svg' alt='AvatarTop')
          h4.text-center Mezcla de residuos
          p.text-center Combinar materiales peligrosos con residuos ordinarios o aprovechables, dificultando su gestión.
        .tarjeta.bg01.px-3.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t1/img68.svg' alt='AvatarTop')
          h4.text-center Entrega a receptores no autorizados
          p.text-center Entregar residuos peligrosos a personas o establecimientos que no cuentan con las condiciones o autorizaciones requeridas.
    p.mb-0 En síntesis, la disposición adecuada de los residuos permite cerrar de manera responsable el proceso de gestión ambiental, mediante el aprovechamiento de los materiales recuperables y la entrega de aquellos que requieren tratamiento o disposición final especializada.
    separador
    #t_1_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.6 Identificación y gestión de riesgos ambientales asociados al mantenimiento
    figure.mb-0
      img(src='@/assets/curso/temas/t1/img69.png', alt='') 
    .cajon.c01.p-4.mb-4
      p.mb-0 Las actividades de mantenimiento de maquinaria agrícola pueden generar situaciones que afectan el ambiente cuando no se identifican y controlan adecuadamente. El manejo de aceites, combustibles, lubricantes, productos químicos y residuos, así como las operaciones de limpieza y reparación, pueden ocasionar derrames, emisiones, vertimientos y contaminación del suelo y el agua.
    p.mb-4 La identificación de los riesgos ambientales permite reconocer las situaciones que pueden generar afectaciones al entorno y establecer medidas para prevenirlas, reducirlas o controlarlas. Para ello, es necesario analizar las actividades realizadas, los materiales utilizados, los residuos generados y las condiciones del lugar de trabajo, como se presenta a continuación:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12
        .titulo-sexto.color-acento-contenido
          h5 Tabla 5.
          span Principales riesgos ambientales en el mantenimiento de maquinaria agrícola
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 25%") Actividad o situación
                th(data-aos="fade-down")(style= "width: 25%") Riesgo ambiental
                th(data-aos="fade-down")(style= "width: 25%") Posibles consecuencias
                th(data-aos="fade-down")(style= "width: 25%") Medidas de prevención y control
            tbody
              tr
                td.td-c01(data-aos="fade-down") Cambio de aceite del motor
                td.td-c01(data-aos="fade-down") Derrame de lubricantes usados
                td.td-c01(data-aos="fade-down") Contaminación del suelo y posibles fuentes de agua.
                td.td-c01(data-aos="fade-down") Utilizar bandejas de recolección, recipientes adecuados y controlar posibles fugas.
              tr
                td(data-aos="fade-down") Almacenamiento de combustibles
                td(data-aos="fade-down") Fugas o derrames
                td(data-aos="fade-down") Contaminación del suelo, generación de vapores y riesgo de incendio.
                td(data-aos="fade-down") Almacenar en recipientes compatibles, cerrados e identificados, en áreas acondicionadas.
              tr
                td.td-c01(data-aos="fade-down") Limpieza de piezas y componentes
                td.td-c01(data-aos="fade-down") Vertimiento de sustancias químicas o aguas contaminadas
                td.td-c01(data-aos="fade-down") Alteración de la calidad del agua y contaminación del suelo.
                td.td-c01(data-aos="fade-down") Utilizar procedimientos de limpieza controlados y evitar descargas sin tratamiento.
              tr
                td(data-aos="fade-down") Sustitución de filtros y baterías
                td(data-aos="fade-down") Manejo inadecuado de residuos peligrosos
                td(data-aos="fade-down") Liberación de sustancias contaminantes y afectaciones al ambiente.
                td(data-aos="fade-down") Separar, identificar y entregar los residuos a gestores autorizados.
              tr
                td.td-c01(data-aos="fade-down") Funcionamiento de motores durante pruebas
                td.td-c01(data-aos="fade-down") Emisión de gases de combustión
                td.td-c01(data-aos="fade-down") Deterioro de la calidad del aire.
                td.td-c01(data-aos="fade-down") Realizar las pruebas en espacios ventilados y mantener los motores en condiciones adecuadas.
              tr
                td(data-aos="fade-down") Almacenamiento inadecuado de residuos
                td(data-aos="fade-down") Fugas, dispersión o mezcla de materiales
                td(data-aos="fade-down") Contaminación del suelo, el agua y el entorno.
                td(data-aos="fade-down") Utilizar recipientes apropiados, áreas señalizadas y controles periódicos.
              tr
                td.td-c01(data-aos="fade-down") Lavado de maquinaria agrícola
                td.td-c01(data-aos="fade-down") Generación de aguas residuales con grasas, aceites y sedimentos
                td.td-c01(data-aos="fade-down") Contaminación de cuerpos de agua y sistemas de drenaje.
                td.td-c01(data-aos="fade-down") Realizar el lavado en áreas acondicionadas y gestionar adecuadamente las aguas residuales.
    .row.justify-content-center.mb-4
      .col-lg-8.col-12
        .tarjeta.tarjeta.c04.px-4.py-2.mb-0
          p.mb-0.text-center Para prevenir y controlar las situaciones identificadas, se recomienda:
    .row.mb-4
      .col-12
        .px-0.py-0
          .row.align-items-center.bg03(data-aos="fade-down")
            .col-lg-4.d-none.d-lg-block.py-0.px-0
              figure(data-aos="zoom-in")
                img(src="@/assets/curso/temas/t1/img70.png", alt="")
            .col-lg-8.px-0.py-0
              SlyderF.custom.color-acento-botones.px-lg-5.py-0.px-0(columnas="col-lg-6 col-xl-6")
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img71.svg", alt="").img100.m-auto
                  h4.text-center Identificación
                  p.text-center Reconocer las actividades que pueden generar impactos ambientales y los materiales involucrados.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img72.svg", alt="").img100.m-auto
                  h4.text-center Prevención
                  p.text-center Establecer procedimientos para evitar derrames, fugas, vertimientos y emisiones innecesarias.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img73.svg", alt="").img100.m-auto
                  h4.text-center Control
                  p.text-center Implementar medidas para contener y atender incidentes ambientales cuando se presenten.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img74.svg", alt="").img100.m-auto
                  h4.text-center Seguimiento
                  p.text-center Realizar inspecciones periódicas de las instalaciones, equipos y áreas de almacenamiento.
                .tarjeta.tarjeta--slyder.p-4
                  .row.justify-content-center.mb-3
                    .col-6.col-lg-6
                      img(src="@/assets/curso/temas/t1/img75.svg", alt="").img100.m-auto
                  h4.text-center Registro
                  p.text-center Documentar los incidentes, las medidas implementadas y los resultados de las acciones de control.
    p.mb-0 En síntesis, la identificación y gestión de los riesgos ambientales permite anticipar situaciones que pueden afectar el entorno y establecer medidas para desarrollar las actividades de mantenimiento de maquinaria agrícola de manera responsable.
</template>
<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>
<style lang="sass"></style>
