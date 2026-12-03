<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  </template>
<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'
export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Microcontroladores y sensores',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> evaluar la comprensión de los conceptos relacionados con la gestión ambiental, la gestión del personal, la organización y ejecución del mantenimiento de maquinaria agrícola, y la evaluación y mejora de estos procesos.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO.',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es el propósito principal de la gestión ambiental durante el mantenimiento de maquinaria agrícola?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Prevenir y controlar los impactos ambientales.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Aumentar la velocidad de los equipos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Disminuir el número de operarios.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Reemplazar los procedimientos técnicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            '¿Cuál de los siguientes residuos requiere un manejo especializado por su posible peligrosidad?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cartón limpio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Papel sin contaminación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Aceite lubricante usado.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Restos de alimentos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            '¿Por qué es importante separar los residuos peligrosos de los aprovechables?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Para facilitar que todos se depositen en el mismo recipiente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Para evitar la contaminación de otros materiales y facilitar su manejo adecuado.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Para disminuir la cantidad de residuos generados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Para permitir que se mezclen con los residuos orgánicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            '¿Cuál es una condición adecuada para almacenar temporalmente aceite usado?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Depositarlo directamente sobre el suelo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Guardarlo en un recipiente cerrado y compatible.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Mezclarlo con agua para reducir su concentración.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Almacenarlo en envases sin identificación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            '¿Cuál es una alternativa adecuada para gestionar los residuos aprovechables, como el metal limpio?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Verterlos en fuentes de agua.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Quemarlos al aire libre.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Mezclarlos con aceite usado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Entregarlos para su reciclaje.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            '¿Cuál de las siguientes acciones contribuye a prevenir los riesgos ambientales durante el mantenimiento?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Verter los líquidos de limpieza en los desagües.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Mezclar los residuos peligrosos con los aprovechables.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Entregar los residuos peligrosos a gestores autorizados.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Almacenar los aceites usados en recipientes abiertos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            '¿Qué característica identifica el trabajo en equipo durante el mantenimiento?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Realizar todas las tareas individualmente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Evitar compartir información técnica.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Coordinar responsabilidades para alcanzar un objetivo común.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Delegar todas las decisiones en una sola persona.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto: '¿Cuál es una característica de un liderazgo participativo?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Imponer decisiones sin consultar al equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Promover la participación del personal en las decisiones.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Evitar la comunicación entre los integrantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Desentenderse de los resultados del trabajo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            'Durante una actividad de mantenimiento, ¿qué acción corresponde a la comunicación asertiva?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Expresar instrucciones de manera clara y respetuosa.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Interrumpir constantemente a los compañeros.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Ocultar información sobre una falla.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Dar instrucciones ambiguas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            '¿Qué método permite comprobar directamente cómo realiza una persona una actividad de mantenimiento?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Revisión del inventario.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Consulta del catálogo de repuestos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Análisis de costos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Observación directa.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto: '¿Cuál es una etapa inicial del proceso de mantenimiento?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Elaborar el informe final.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Identificar las necesidades del equipo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Cerrar el historial del equipo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Disponer los repuestos utilizados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            '¿Qué información debe incluir la programación de una actividad de mantenimiento?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente el nombre del equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Solo el costo de los repuestos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Actividad, responsable, recursos y tiempo estimado.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Exclusivamente la marca del fabricante.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            '¿Para qué se utiliza una llave dinamométrica durante el mantenimiento?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Medir la presión de los neumáticos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Comprobar la temperatura del motor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Identificar códigos de fallas electrónicas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Aplicar un torque de apriete determinado.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            '¿Cuál es la diferencia principal entre una herramienta y un insumo de mantenimiento?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La herramienta se utiliza para ejecutar tareas y el insumo se consume o se repone.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Ambos se consumen completamente en cada actividad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El insumo siempre es un equipo electrónico.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La herramienta solo se utiliza para almacenar repuestos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            '¿Qué documento técnico proporciona instrucciones del fabricante para realizar el mantenimiento?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Registro de asistencia del personal.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Manual de mantenimiento.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Informe de compras.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cronograma de reuniones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            'En un inventario, ¿cómo se calcula la existencia actual de un repuesto?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Existencia inicial menos entradas más salidas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Entradas más salidas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Existencia inicial más entradas menos salidas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Existencia inicial multiplicada por las entradas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            '¿Cuál es una práctica adecuada para organizar los archivos digitales de mantenimiento?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Guardar todos los documentos en una sola carpeta sin nombres.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar los registros después de cada intervención.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Compartir las contraseñas de acceso con todo el personal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Clasificar los archivos en carpetas y utilizar nombres descriptivos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Cuál es la diferencia entre identificar una falla y analizar sus causas?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Identificar consiste en reconocer la anomalía y analizar consiste en determinar por qué ocurrió.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Identificar consiste en reemplazar los componentes y analizar en comprar repuestos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Identificar consiste en elaborar informes y analizar en almacenar herramientas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Ambas actividades consisten únicamente en limpiar la maquinaria.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            '¿Qué método permite explorar las posibles causas de una falla mediante la pregunta repetida “¿por qué?”?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Clasificación ABC.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Método de los cinco porqués.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Método PEPS.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Observación del desempeño.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia una buena comprensión de los conceptos relacionados con la gestión ambiental, la organización y ejecución del mantenimiento de maquinaria agrícola, así como la evaluación y mejora de estos procesos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto: '¿Cuál es el propósito de un informe de mantenimiento?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sustituir los manuales técnicos del fabricante.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar la necesidad de evaluar el equipo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Registrar las actividades, los resultados y las recomendaciones.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Evitar el registro de las fallas encontradas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
          mensaje_incorrecto:
            'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
