export default {
  global: {
    Name: 'Ejecución, evaluación y mejora del mantenimiento de maquinaria agrícola',
    Description:
      'El componente formativo aborda la gestión ambiental y del personal, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación de los procesos, la identificación y corrección de fallas y la elaboración de informes, considerando los manuales técnicos y la normativa aplicable.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Gestión ambiental del mantenimiento de maquinaria agrícola',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Normativa ambiental aplicable al mantenimiento de maquinaria agrícola',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Gestión y clasificación de residuos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Características y manejo de residuos peligrosos',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Almacenamiento de residuos',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Disposición de residuos',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo:
              'Identificación y gestión de riesgos ambientales asociados al mantenimiento',
            hash: 't_1_6',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Gestión del personal en las actividades de mantenimiento',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Trabajo en equipo',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Liderazgo',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Comunicación asertiva',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Métodos de evaluación del personal',
            hash: 't_2_4',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo:
          'Organización y ejecución del mantenimiento de maquinaria agrícola',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Proceso de mantenimiento',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo:
              'Planeación y ejecución de las actividades de mantenimiento',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Herramientas para el mantenimiento',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Insumos utilizados en el mantenimiento',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Repuestos',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Manuales técnicos para el mantenimiento',
            hash: 't_3_6',
          },
          {
            numero: '3.7',
            titulo: 'Gestión de la información y documentación',
            hash: 't_3_7',
          },
          {
            numero: '3.8',
            titulo: 'Gestión de inventarios',
            hash: 't_3_8',
          },
          {
            numero: '3.9',
            titulo: 'Gestión y almacenamiento de archivos digitales',
            hash: 't_3_9',
          },
          {
            numero: '3.10',
            titulo:
              'Identificación y detección de fallas en el proceso de mantenimiento',
            hash: 't_3_10',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Evaluación y mejora del mantenimiento de maquinaria agrícola',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Evaluación del proceso de mantenimiento',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Análisis de fallas y sus causas',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Corrección de fallas en la maquinaria agrícola',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo:
              'Procedimientos para la implementación de acciones correctivas',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Elaboración de informes de mantenimiento',
            hash: 't_4_5',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Acción correctiva',
      significado:
        'Medida implementada para eliminar la causa de una falla o problema y evitar que vuelva a presentarse.',
    },
    {
      termino: 'Almacenamiento',
      significado:
        'Proceso de guardar y conservar herramientas, insumos, repuestos y residuos en espacios adecuados.',
    },
    {
      termino: 'Comunicación asertiva',
      significado:
        'Capacidad de expresar ideas, instrucciones y opiniones de manera clara, respetuosa y oportuna.',
    },
    {
      termino: 'Disposición final',
      significado:
        'Proceso mediante el cual los residuos que no pueden aprovecharse se entregan a instalaciones autorizadas para su manejo definitivo.',
    },
    {
      termino: 'Evaluación del mantenimiento',
      significado:
        'Proceso de revisión que permite determinar si las actividades realizadas cumplen los requisitos técnicos establecidos.',
    },
    {
      termino: 'Falla',
      significado:
        'Alteración o anomalía que afecta el funcionamiento de una máquina o de alguno de sus componentes.',
    },
    {
      termino: 'Gestión ambiental',
      significado:
        'Conjunto de acciones orientadas a prevenir, controlar y reducir los impactos ambientales generados por las actividades de mantenimiento.',
    },
    {
      termino: 'Gestión de inventarios',
      significado:
        'Proceso de organización, registro y control de las existencias de herramientas, insumos y repuestos.',
    },
    {
      termino: 'Insumo',
      significado:
        'Material o producto utilizado durante las actividades de mantenimiento, como lubricantes, limpiadores y sellantes.',
    },
    {
      termino: 'Liderazgo',
      significado:
        'Capacidad de orientar, coordinar y motivar al personal para alcanzar los objetivos establecidos.',
    },
    {
      termino: 'Manual técnico',
      significado:
        'Documento del fabricante que contiene especificaciones, instrucciones y procedimientos para operar y mantener la maquinaria.',
    },
    {
      termino: 'Mantenimiento preventivo',
      significado:
        'Conjunto de actividades programadas para conservar la maquinaria en condiciones adecuadas y reducir la posibilidad de fallas.',
    },
    {
      termino: 'Repuesto',
      significado:
        'pieza o componente utilizado para sustituir otro que presenta desgaste, daño o deterioro.',
    },
    {
      termino: 'Residuo peligroso',
      significado:
        'Material que, por sus características, puede representar riesgos para la salud o el ambiente y requiere un manejo especial.',
    },
    {
      termino: 'Torque',
      significado:
        'Fuerza de giro aplicada a un elemento de fijación, como un tornillo o una tuerca, durante su ajuste.',
    },
  ],
  referencias: [
    {
      referencia:
        'American Society for Quality. (s. f.). Five whys and five hows.',
      link: '',
    },
    {
      referencia: 'American Society for Quality. (s. f.). Learn About Quality.',
      link: 'https://asq.org/quality-resources/fishbone',
    },
    {
      referencia:
        'American Society for Quality. (s. f.). Start your journey with root cause analysis.',
      link: '',
    },
    {
      referencia:
        'Asamblea Nacional Constituyente. (1991). Constitución Política de Colombia.',
      link: 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?150=&i=4125',
    },
    {
      referencia: 'Congreso de Colombia. (1993). Ley 99 de 1993.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=297',
    },
    {
      referencia: 'Congreso de Colombia. (2008). Ley 1252 de 2008.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=33965',
    },
    {
      referencia:
        'Google. (s. f.). Hojas de cálculo de Google. Google Workspace.',
      link: 'https://workspace.google.com/products/sheets/',
    },
    {
      referencia: 'Microsoft. (s. f.). Microsoft Excel. Microsoft 365.',
      link: 'https://www.microsoft.com/es-co/microsoft-365/excel',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2015). Decreto 1076 de 2015.',
      link: 'https://cancilleria.gov.co/normograma/compilacion/docs/decreto_1076_2015.htm',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2019). Resolución 2184 de 2019.',
      link: 'https://cancilleria.gov.co/sites/default/files/Normograma/docs/resolucion_minambienteds_2184_2019.htm',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2023). Resolución 839 de 2023.',
      link: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=146438',
    },
    {
      referencia: 'Odoo S. A. (s. f.). Un sistema de inventario moderno.',
      link: 'https://www.odoo.com/es_ES/app/inventory',
    },
    {
      referencia:
        "Software ERPNext. (s. f.). ERPNext: The only ERP you'll ever need.",
      link: 'https://erpnext.com/',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez ',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción ',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Jorge Enrique Rodríguez Vargas',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Viviana Esperanza Herrera Quiñonez',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jose Yobani Penagos Mora',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Sebastian Trujillo Afanador',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Gilberto Junior Rodríguez Rodríguez',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'María Fernanda Pineda Mora',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Jorge Bustos Gómez',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
