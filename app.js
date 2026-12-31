(() => {
  'use strict';

  const SLIDE_THEMES = [
    'cover', 'sky', 'lilac', 'mint', 'amber', 'sky',
    'coral', 'coral', 'mint', 'lilac', 'rose', 'amber', 'lilac', 'mint', 'rose'
  ];
  const SLIDE_DURATION_MS = 6500;

  
  
  const CATEGORY_STATS = [
    { name: 'UI / UX y Temas', count: 213 },
    { name: 'Docentes y Auth', count: 78 },
    { name: 'Validación y QA', count: 73 },
    { name: 'Planificaciones', count: 64 },
    { name: 'Mallas y UC', count: 59 },
    { name: 'Exportación y Git', count: 52 },
    { name: 'Horarios y Aulas', count: 43 }
  ];

  
  
  const TOP_TOOLS = [
    { name: 'XAMPP', role: 'Sin él no arranca ni el servidor ni MySQL', icon: 'assets/tools/xampp.svg', full: false },
    { name: 'Sublime Text', role: 'Edición rápida de código, rutas y vistas', icon: 'assets/tools/sublime.png', full: true },
    { name: 'Antigravity', role: 'Desarrollo asistido, prompts y pruebas QA', icon: 'assets/tools/antigravity.png', full: false },
    { name: 'Google Docs & Drive', role: 'Todo el informe, anexos y respaldos del equipo', icon: 'assets/tools/docs.png', full: false },
    { name: 'WhatsApp', role: 'Coordinación diaria y acuerdos de todos', icon: 'assets/tools/whatsapp.png', full: false },
    { name: 'GitHub', role: 'Versiones, commits, changelogs y merges', icon: 'assets/tools/github.png', full: false }
  ];

  
  const TOP_MODULES = [
    { name: 'Dashboard y Temas', meta: 'Bento Grid · Modo claro/oscuro · Sidebar', count: 93 },
    { name: 'Docentes y Auth', meta: 'Cédula · RIF · Registro · Correo SMTP', count: 75 },
    { name: 'Mallas y UC', meta: 'Gaceta · Trayectos · No duplicidad', count: 45 },
    { name: 'Planificaciones', meta: '4 cortes × 25% · Catálogos didácticos', count: 42 },
    { name: 'Aularios', meta: 'Disponibles · Dañados · Faltantes', count: 19 }
  ];

  
  const HOURLY_COUNTS = [
    20, 7, 1, 0, 0, 0, 0, 8,
    24, 27, 17, 24, 15, 16, 6, 17,
    12, 16, 14, 14, 27, 36, 34, 27
  ];

  
  const OBSESSIONS = [
    { word: 'docente', count: 43, size: 'xl' },
    { word: 'malla / UC', count: 43, size: 'xl' },
    { word: 'validar', count: 35, size: 'lg' },
    { word: 'bug / error', count: 24, size: 'lg' },
    { word: 'no me gusta', count: 16, size: 'md' },
    { word: 'Laravel', count: 15, size: 'md' },
    { word: 'PDF / Excel', count: 14, size: 'md' },
    { word: 'GitHub', count: 13, size: 'sm' },
    { word: 'minimalista', count: 12, size: 'sm' },
    { word: 'badge', count: 11, size: 'sm' }
  ];

  
  const TOP_5_PROMPTS = [
    { id: 'p1', title: 'UI Minimalista sin Ruido', subtitle: 'UI / UX y Temas · 213 menciones', code: 'UI', bg: '#f3a9a1' },
    { id: 'p8', title: 'Verificación por Correo SMTP', subtitle: 'Docentes y Auth · 78 menciones', code: 'DA', bg: '#f4b2d4' },
    { id: 'p4', title: 'Validaciones en Línea & QA', subtitle: 'Validación y QA · 73 menciones', code: 'QA', bg: '#f7d589' },
    { id: 'p5', title: 'Planificaciones 4×25% y Catálogos', subtitle: 'Planificaciones · 64 menciones', code: 'PL', bg: '#aba8f8' },
    { id: 'p2', title: 'Mallas de Gaceta y No Duplicidad', subtitle: 'Mallas y UC · 59 menciones', code: 'MC', bg: '#a9f093' }
  ];

  
  const PROMPTS_LIBRARY = [
    {
      id: 'p1',
      title: 'UI Minimalista sin Ruido',
      category: 'UI / UX y Temas',
      rgb: '243, 169, 161',
      date: '21 Dic 2026',
      tool: 'Skill /ui-ux-pro-max',
      description: 'Nuestro prompt estrella: limpiar tablas y paneles eliminando badges decorativos, dobles cajas y texto innecesario.',
      realPrompt: 'necesito que mejores esa tabla visualmente la quiero mas simple y minimalista NO BADGES NI TEXTOS INNECESARIOS y /ui-styling /ui-ux-pro-max',
      templatePrompt: 'Mejora visualmente la interfaz de [vista/módulo] en [sistema]. Hazla minimalista y fácil de escanear: elimina badges decorativos, contenedores anidados y textos innecesarios. Prioriza jerarquía tipográfica, contraste accesible y acciones claras.'
    },
    {
      id: 'p2',
      title: 'Mallas de Gaceta y No Duplicidad',
      category: 'Mallas y UC',
      rgb: '169, 240, 147',
      date: '27 Nov 2026',
      tool: 'Regla de negocio',
      description: 'Evita duplicar unidades curriculares entre semestres y separa borradores de la malla oficial publicada en gaceta.',
      realPrompt: 'necesito que no exista duplicidad en las unidades curriculares porque si en los 10 semestres hay una materia de deportes se repite 10 veces [...] el trayecto inicial no puede tener UC pero el semestre 1 sí',
      templatePrompt: 'Analiza el modelo de [entidad principal] en [sistema]. Define reglas para evitar registros duplicados entre [períodos/semestres], distinguiendo entre registros oficiales (inmutables) y borradores editables, y valida restricciones como [ej. UC = 0 en Trayecto Inicial].'
    },
    {
      id: 'p3',
      title: 'Inventario Real de Aularios',
      category: 'Horarios y Aulas',
      rgb: '143, 217, 249',
      date: '27 Nov 2026',
      tool: 'Diseño de dominio',
      description: 'Modela no solo lo que existe en un aula, sino también lo dañado y lo que falta para acondicionarla.',
      realPrompt: 'me encanta como está aularios formulado pero hay un detalle que habla siempre de lo que tiene el aula y no hay algo que diga de lo que le falta [...] y no solo quedarme en lo que falta si no en lo que está malo o dañado',
      templatePrompt: 'Revisa el módulo de inventario de [aulas/equipos/recursos]. Propón un esquema que permita registrar por cada elemento: cantidad total disponible, en buen estado, dañada y faltante, sin duplicar metas irreales ni confundir el historial.'
    },
    {
      id: 'p4',
      title: 'Validaciones en Línea & QA',
      category: 'Validación y QA',
      rgb: '247, 213, 137',
      date: '27 Nov 2026',
      tool: 'Auditoría de formularios',
      description: 'Detecta campos sin validación en tiempo real, evita texto en campos numéricos y añade pruebas por módulo.',
      realPrompt: 'que validaciones hay en unidades curriculares para ver si faltan algunos [...] porfa donde falte validacion en linea añadelo [...] si puedes hacer testeos en los ultimos modulos que hemos tocado estaria chevere',
      templatePrompt: 'Audita las validaciones cliente y servidor del módulo [nombre del módulo]. Lista los huecos detectados (duplicados, tipos de datos, rangos, campos obligatorios), agrega validación en línea clara y genera casos de prueba de éxito y error.'
    },
    {
      id: 'p5',
      title: 'Planificaciones 4×25% y Catálogos',
      category: 'Planificaciones',
      rgb: '171, 168, 248',
      date: '21 Dic 2026',
      tool: 'Modelado de BD',
      description: 'Convierte campos repetitivos (técnicas, indicadores y recursos) en catálogos filtrables para que el docente escriba menos.',
      realPrompt: 'Dice que las técnicas, los logros, los recursos la idea es que el docente escriba menos, dice que esos tienen que ser tablas, genera una idea antes de hacer [...] cada corte debe valer 25%',
      templatePrompt: 'Diseña la estructura de base de datos y el formulario de [documento académico]. Convierte los campos repetitivos ([lista: técnicas, logros, recursos]) en tablas de catálogo con selector + opción de agregar nuevo registro, respetando ponderaciones de [ej. 4 cortes de 25%].'
    },
    {
      id: 'p6',
      title: 'Migración de PHP Plano a Laravel 12',
      category: 'Validación y QA',
      rgb: '247, 213, 137',
      date: '12 Oct 2026',
      tool: 'Arquitectura MVC',
      description: 'Prompt fundacional que guió el salto de PHP tradicional hacia Laravel manteniendo compatibilidad y BD separada.',
      realPrompt: 'Por favor, realiza la migración completa de mi sistema actual de PHP plano a Laravel [...] Crea una copia de trabajo y configura una nueva base de datos [...] dame las diferencias entre sagpro_db y sagpro_laravel_db',
      templatePrompt: 'Planifica y ejecuta la migración de [proyecto] desde [stack origen] hacia [framework destino]. Paso 1: crea copia de entorno y BD separada. Paso 2: mapea rutas, modelos MVC y controladores sin romper vistas. Paso 3: documenta las diferencias clave de esquema.'
    },
    {
      id: 'p7',
      title: 'Parser Automático de PDF de Mallas',
      category: 'Mallas y UC',
      rgb: '169, 240, 147',
      date: '25 Nov 2026',
      tool: 'Ideación técnica',
      description: 'Exploración de soluciones confiables para leer unidades curriculares desde un PDF sin depender de APIs frágiles.',
      realPrompt: 'me gustaria que cuando se suba una malla de una vez reconozca las unidades curriculares, las unidades de credito y todo eso [...] dame ideas',
      templatePrompt: 'Necesito extraer datos estructurados ([campos]) desde documentos PDF con formato [descripción]. Compara 3 enfoques (parser determinístico, OCR local y modelo de IA), señalando precisión, costo, riesgos de mantenimiento y plan de revisión humana.'
    },
    {
      id: 'p8',
      title: 'Verificación por Correo sin Costo',
      category: 'Docentes y Auth',
      rgb: '244, 178, 212',
      date: '05 Nov 2026',
      tool: 'Laravel + SMTP',
      description: 'Implementa códigos de verificación para registro y recuperación de contraseñas usando SMTP configurable en .env.',
      realPrompt: 'se puede añadir algun sistema de codigo de verificación por correo sin necesidad de pagar por aqui por laravel, alguien me dijo que en el archivo env lo puedo hacer y añadir una clave que me de google y asi',
      templatePrompt: 'Guíame para implementar verificación por correo con código OTP de [6] dígitos en [framework] usando SMTP gratuito (.env con contraseña de aplicación). Incluye expiración, límite de intentos, plantilla de correo legible y manejo seguro de credenciales.'
    },
    {
      id: 'p9',
      title: 'Dashboard Decisivo (Bento Grid)',
      category: 'UI / UX y Temas',
      rgb: '243, 169, 161',
      date: '19 Dic 2026',
      tool: 'Dashboard UX',
      description: 'Convierte un inicio decorativo en un centro de decisiones rápidas: faltantes, plazos y exportación directa.',
      realPrompt: 'pero quiero que el index sea mas decisivo, mas para sacar pdf o excel, tambien para ver cosas super rapidas y tener metricas NECESARIAS a la mano [...] no rellenes cosas por rellenar',
      templatePrompt: 'Rediseña el panel principal de [sistema] en un Bento Grid minimalista enfocado en tomar decisiones: muestra solo [3–5] métricas accionables (pendientes, plazos, alertas) y accesos rápidos para exportar PDF/Excel. Elimina gráficos o textos de relleno.'
    },
    {
      id: 'p10',
      title: 'Exportar PDF/Excel y Changelogs',
      category: 'Exportación y Git',
      rgb: '184, 242, 138',
      date: '27 Nov / 19 Dic 2026',
      tool: 'Git & Reportes',
      description: 'Revisa cambios recientes en Git y redacta changelogs claros con el estilo propio del equipo.',
      realPrompt: 'REVISA MIS CAMBIOS SIN SUBIR DE GITHUB Y REVISA COMO SON MIS CHANGELOG Y ARMAME UN CHANGELOG CON TODO LO QUE HE HECHO',
      templatePrompt: 'Inspecciona el `git diff` y los últimos [N] commits del repositorio. Redacta un changelog claro en español respetando el estilo previo del equipo, agrupado en: Nuevas funciones, Correcciones y Mejoras visuales.'
    },
    {
      id: 'p11',
      title: 'El Prompt Maratón (Cédula y RIF)',
      category: 'Docentes y Auth',
      rgb: '247, 213, 137',
      date: '01 Nov 2026',
      tool: 'PHP + Base de Datos',
      description: 'Nuestro prompt más largo (481 palabras): especificación completa para ampliar el campo cédula e integrar validación de RIF.',
      realPrompt: 'Actúa como un desarrollador experto en PHP y bases de datos. Necesito que modifiques el módulo de profesores en nuestro sistema para expandir el campo de la cédula e implementar la validación del RIF (Registro de Información Fiscal)...',
      templatePrompt: 'Actúa como desarrollador experto en [stack]. Modifica el módulo de [entidad] para ampliar el campo [campo actual] e implementar validación de [nuevo documento/formato]. Detalla: cambios SQL seguros, validación frontend/backend, mensajes de error y pruebas.'
    },
    {
      id: 'p12',
      title: 'Creador de Temas con Contraste Auto',
      category: 'UI / UX y Temas',
      rgb: '243, 169, 161',
      date: '19 Dic 2026',
      tool: 'Color & Accesibilidad',
      description: 'Calcula automáticamente si el texto debe ser negro o blanco según el fondo y evita duplicar temas al editarlos.',
      realPrompt: 'se puede hacer algun tipo de sistema para el creador de temas, que vaya adaptando que tan negro o blanco van a hacer los textos y las cosas? [...] añade una validacion de que los nombres de los temas no pueden llamarse igual',
      templatePrompt: 'Implementa en [sistema] un creador de temas que calcule automáticamente el color de texto (oscuro o claro) con contraste mínimo 4.5:1 según la luminancia del fondo. Permite editar solo temas creados por el usuario y valida nombres únicos.'
    },
    {
      id: 'p13',
      title: 'Select Dinámico de Secciones',
      category: 'Planificaciones',
      rgb: '171, 168, 248',
      date: '06 Nov 2026',
      tool: 'UX de Formularios',
      description: 'Reemplaza un campo de texto libre por un selector dinámico de secciones disponibles para evitar errores de tipeo.',
      realPrompt: 'hay una forma de poder cambiar el campo de texto de seccion en planificaciones y que sea un select de las disponibles?',
      templatePrompt: 'En el formulario de [módulo], reemplaza el campo de texto libre [campo] por un `<select>` alimentado dinámicamente desde [tabla/endpoint] mostrando solo registros disponibles. Mantén el valor seleccionado al editar y valida en backend.'
    },
    {
      id: 'p14',
      title: 'Exportar Excel y PDF en UC',
      category: 'Exportación y Git',
      rgb: '184, 242, 138',
      date: '27 Nov 2026',
      tool: 'Reportes Laravel',
      description: 'Replica el patrón de exportación existente en otros módulos para descargar listados filtrados en Excel y PDF.',
      realPrompt: 'uuuu tengo una idea haz un exportar tanto en excel como pdf en unidades curriculares asi como estan en los otros modulos',
      templatePrompt: 'Implementa exportación a Excel y PDF en el módulo [nombre] siguiendo el mismo patrón visual y de rutas usado en [módulo de referencia]. Respeta los filtros activos, incluye encabezados institucionales y valida resultados vacíos.'
    },
    {
      id: 'p15',
      title: 'Auditoría de Rendimiento SPA',
      category: 'Validación y QA',
      rgb: '247, 213, 137',
      date: '06 Nov 2026',
      tool: 'Diagnóstico JS/Red',
      description: 'Detecta por qué ciertos módulos tardan en cargar dentro de la navegación interna tipo SPA.',
      realPrompt: 'necesito que revises el spa porque estan raras las cargas entre cada modulo, ok muchos modulos cargan super rapido pero de un tiempo a acá algun que otro modulo si se tarda lo suyo y ese codigo lo veo raro',
      templatePrompt: 'Analiza la carga y navegación interna tipo SPA entre los módulos de [proyecto]. Identifica scripts duplicados, listeners que no se limpian, peticiones bloqueantes o consultas lentas, y propón optimizaciones ordenadas por impacto.'
    },
    {
      id: 'p16',
      title: 'Mantener Arquitectura MVC Pura',
      category: 'Validación y QA',
      rgb: '247, 213, 137',
      date: '09 Nov 2026',
      tool: 'Code Review',
      description: 'Candado de calidad para asegurar que ningún cambio meta consultas SQL directas dentro de los controladores.',
      realPrompt: 'asegurate que con los cambios que hiciste no añadiste peticiones de db en el controlador y no hayas roto el modelo mvc clasico',
      templatePrompt: 'Revisa los cambios recientes en [archivos/módulo]. Verifica que no existan consultas directas a base de datos en controladores ni lógica de negocio en vistas, respetando estrictamente la separación MVC de [framework].'
    },
    {
      id: 'p17',
      title: 'Trayecto Inicial con UC Bloqueadas',
      category: 'Mallas y UC',
      rgb: '169, 240, 147',
      date: '09 Nov 2026',
      tool: 'Regla de dominio',
      description: 'Automatiza la regla académica: si se selecciona Trayecto Inicial, las unidades de crédito quedan en 0 y bloqueadas.',
      realPrompt: 'en Unidades curriculares cuando se seleccione trayecto inicial el campo de unidades de credito se bloquee y quede en 0',
      templatePrompt: 'Agrega una regla reactiva en el formulario de [módulo]: cuando [campo selector] sea igual a [valor especial], establece [campo dependiente] en [valor fijo] y deshabilítalo en interfaz, reforzando la misma regla en la validación del backend.'
    },
    {
      id: 'p18',
      title: 'Revisión Crítica de Commits',
      category: 'Exportación y Git',
      rgb: '184, 242, 138',
      date: '27 Nov 2026',
      tool: 'Git / Trabajo en equipo',
      description: 'Resume y evalúa los últimos commits de un compañero antes de integrar cambios al proyecto principal.',
      realPrompt: 'revisa los ultimos 8 cambios del github del señor javocamacaro y explicalo (tienes total derecho a juzgar tambien)',
      templatePrompt: 'Revisa los últimos [N] commits del autor [usuario/rama] en este repositorio. Resume en lenguaje sencillo qué módulos tocó, qué mejoras aportó y señala con criterio cualquier riesgo, deuda técnica o posible conflicto.'
    },
    {
      id: 'p19',
      title: 'Alertas SweetAlert2 y Unicidad',
      category: 'Docentes y Auth',
      rgb: '244, 178, 212',
      date: '02 Sep 2026',
      tool: 'Frontend UX + Validación',
      description: 'Unifica alertas visuales con SweetAlert2 en usuarios y profesores, validando que no existan usuarios duplicados.',
      realPrompt: 'en usuario.php deberia validar si hay otro usuario con el mismo usuario [...] necesito que añadas un estilo de alerta que está presente en varios archivos [...] es sweet alert 2',
      templatePrompt: 'Estandariza las alertas de [módulos] usando [SweetAlert2 / librería] con el mismo estilo de [archivo referencia]. Agrega además validación en cliente y servidor para impedir duplicados en [campo único] con mensaje claro.'
    },
    {
      id: 'p20',
      title: 'Auditoría QA sin Modificar Código',
      category: 'Validación y QA',
      rgb: '247, 213, 137',
      date: '31 Ago 2026',
      tool: 'Browser QA',
      description: 'Recorre la app local como usuario real para encontrar errores de validación antes de una entrega o defensa.',
      realPrompt: '/browser Realiza una sesión de pruebas de calidad (QA) y auditoría de validaciones en la interfaz de mi sistema local sin modificar el código fuente',
      templatePrompt: 'Realiza una auditoría QA en [URL local] sin modificar código fuente. Prueba campos vacíos, formatos inválidos, duplicados y permisos por rol. Entrega un reporte priorizado con pasos para reproducir cada hallazgo.'
    },
    {
      id: 'p21',
      title: 'Indexación Técnica del Repositorio',
      category: 'Planificaciones',
      rgb: '171, 168, 248',
      date: '07 Nov 2026',
      tool: 'Antigravity / Repositorio',
      description: 'Aporte de Zalex: establece el contexto técnico completo del repositorio antes de generar diagramas y documentación.',
      realPrompt: 'Actúa como la base de conocimiento técnica principal y asistente experto de este repositorio. Tu único objetivo en esta primera interacción es INDEXAR Y APRENDER...',
      templatePrompt: 'Actúa como la base de conocimiento técnica principal de [nombre_del_proyecto]. Indexa y analiza la arquitectura, base de datos y módulos del repositorio antes de responder tareas posteriores.'
    },
    {
      id: 'p22',
      title: 'Diagramas UML en PlantUML',
      category: 'UI / UX y Temas',
      rgb: '243, 169, 161',
      date: '07 Nov 2026',
      tool: 'PlantUML',
      description: 'Aporte de Zalex: estandariza la generación de diagramas del sistema exclusivamente en código PlantUML.',
      realPrompt: 'A partir de este momento, cada vez que te pida un diagrama del sistema, debes generarlo exclusivamente en código PlantUML (@startuml ... @enduml). REGLAS DE GENERACIÓN...',
      templatePrompt: 'Cada vez que solicite un diagrama de [nombre_del_sistema], genéralo exclusivamente en código PlantUML (@startuml ... @enduml) asegurando conexiones y relaciones correctas entre [entidades_o_clases].'
    },
    {
      id: 'p23',
      title: 'Diagrama de Clases para StarUML',
      category: 'UI / UX y Temas',
      rgb: '243, 169, 161',
      date: '07 Nov 2026',
      tool: 'StarUML v8.0+',
      description: 'Aporte de Zalex: genera el diseño de arquitectura UML de clases compatible con StarUML.',
      realPrompt: 'Actúa como un diseñador de arquitectura UML experto en StarUML (v8.0+). Necesito que generes el diagrama de [Diagrama de clases del sistema] para el sistema...',
      templatePrompt: 'Actúa como diseñador de arquitectura UML experto en [herramienta_UML]. Genera el [tipo_de_diagrama] para [nombre_del_sistema] respetando los módulos y relaciones de la base de datos.'
    },
    {
      id: 'p24',
      title: 'Trazabilidad de Casos de Uso',
      category: 'Mallas y UC',
      rgb: '169, 240, 147',
      date: '26 Dic 2026',
      tool: 'Informe / Casos de Uso',
      description: 'Aporte de Zalex: alinea las tablas de especificación de casos de uso con los requerimientos y reglas visuales.',
      realPrompt: 'Mi profesora pidió que las tablas de especificación de casos de uso de la Fase 2 cumplan dos cosas: Trazabilidad: cada caso de uso debe indicar explícitamente...',
      templatePrompt: 'Revisa las tablas de especificación de casos de uso de [fase_o_modulo] en [documento] para asegurar trazabilidad con los requerimientos, precondiciones, postcondiciones y reglas de negocio a nivel visual.'
    },
    {
      id: 'p25',
      title: 'Sincronización de Informe en Drive',
      category: 'Exportación y Git',
      rgb: '184, 242, 138',
      date: '28 Dic 2026',
      tool: 'Google Drive / GitHub',
      description: 'Aporte de Zalex: verifica cambios subidos a GitHub y actualiza la versión vigente del informe en Google Drive.',
      realPrompt: 'Usa el plugin de Google Drive para actualizar la nueva versión del archivo Informe_de_Proyecto_Actual.docx existente en Drive (reemplazando el contenido del archivo actual...)',
      templatePrompt: 'Verifica los cambios recientes en [repositorio_o_rama] y actualiza la versión vigente de [archivo_documento] en Google Drive conservando el archivo existente.'
    },
    {
      id: 'p26',
      title: 'Manual de Instalación (solo lectura)',
      category: 'Exportación y Git',
      rgb: '184, 242, 138',
      date: '28 Dic 2026',
      tool: 'Antigravity',
      description: 'Aporte de Gino: actualiza el manual de instalación leyendo el código real de SAGPRO, sin modificar el sistema ni hacer push a GitHub.',
      realPrompt: 'necesito que este manual lo actualices [...] por favor no modifiques nada del sistema simplemente agarra datos del sistema y actulizas el informe, no hace nada que subas ningun cambio al git hub [...] que lo pueda entender cualquier tipo de persona (profesor, coordinador y administrativo)',
      templatePrompt: 'Actualiza el [TIPO_DOCUMENTO] extrayendo únicamente la información real del sistema [NOMBRE_PROYECTO]. No modifiques ningún archivo del proyecto ni realices commits o push en GitHub; edita exclusivamente el documento de salida. Asegúrate de no recortar información técnica y de que sea comprensible para [ROLES_DESTINO].'
    },
    {
      id: 'p27',
      title: 'Manual de Instalación DOCX con Capturas',
      category: 'Exportación y Git',
      rgb: '184, 242, 138',
      date: '23 Nov 2026',
      tool: 'Antigravity',
      description: 'Aporte de Gino: genera un manual de instalación independiente en Word (.docx) con portada minimalista y capturas paso a paso.',
      realPrompt: 'necesito que hagas un manual de instalacion aparte [...] lo vas a rellenar con los datos del sistema sagpro [...] en formato word que ese formato es docx, la portada contiene nada mas el nombre del sistema y el nombre del manual [...] agrega capturas de pantalla de cada proceso',
      templatePrompt: 'Genera un manual de instalación independiente en formato [FORMATO] para el sistema [NOMBRE_PROYECTO] tomando como referencia la estructura adjunta. Mantén en la portada únicamente el nombre del sistema y el título del manual, e incluye capturas de pantalla paso a paso y explicaciones claras de cada programa requerido.'
    },
    {
      id: 'p28',
      title: 'Planificación de Adiestramiento (4 Semanas)',
      category: 'Planificaciones',
      rgb: '171, 168, 248',
      date: '27 Nov 2026',
      tool: 'Antigravity',
      description: 'Aporte de Gino: reorganiza la capacitación en 4 semanas (dos clases semanales) en DOCX sin alterar datos institucionales.',
      realPrompt: 'necesito que esta planificacion de adiestramiento la hagas pero con cuatro semanas [...] en cada semana se dan dos clases por eso tienes que especificar en el cuadro lateral izquierdo la semana y los dos dias [...] formato docx y que me lo entregues descomprimido',
      templatePrompt: 'Reestructura esta planificación de adiestramiento en [N_SEMANAS] semanas comenzando en [FECHA_INICIO] y continuando desde [FECHA_CONTINUACION]. Indica en la columna lateral izquierda la semana y los [N_DIAS] días de clase seleccionados. Entrega el resultado en formato [FORMATO] sin alterar los datos fijos de sección, tutor, trayecto, unidad curricular ni objetivo.'
    },
    {
      id: 'p29',
      title: 'Diagrama de Componentes (3 Capas XML)',
      category: 'Exportación y Git',
      rgb: '184, 242, 138',
      date: '07 Nov 2026',
      tool: 'Antigravity',
      description: 'Aporte de Gino: actualiza las capas de interfaz, negocio y datos en un solo diagrama XML depurando elementos obsoletos.',
      realPrompt: 'Diagrama de Componentes y necesito que la capa de interfaz la actualices con los datos que te di, también necesito que cambies la capa de negocio y la capa de datos [...] en un solo diagrama en formato XML [...] lo que veas que ya no va en el diagrama, lo quitas.',
      templatePrompt: 'Actualiza el Diagrama de Componentes adjunto modificando únicamente las capas de [CAPAS] con base en los requerimientos vigentes. Entrega un solo diagrama en formato [FORMATO] respetando la estructura visual de referencia y eliminando los módulos obsoletos que ya no correspondan.'
    },
    {
      id: 'p30',
      title: 'Explicación Accesible de Transacciones',
      category: 'Docentes y Auth',
      rgb: '244, 178, 212',
      date: '25 Nov 2026',
      tool: 'Antigravity',
      description: 'Aporte de Gino: pide una explicación clara de transacciones, seguridad y vistas públicas de SAGPRO para la defensa.',
      realPrompt: 'necesito que me expliques cual es la transaccion que tenemos en el codigo del sistema, no se mucho del tema, pero entrando en como funciona un sistema con la seguridad, con las vistas hacia el publico, explicame que transacciones tenemos nosotros en nuestro sistema',
      templatePrompt: 'Explica en lenguaje claro y accesible qué transacciones existen en el código de [NOMBRE_PROYECTO], cómo protegen la integridad y seguridad de los datos y cómo interactúan con las vistas públicas del sistema.'
    }
  ];

  
  const QUIZ_ROUNDS = [
    {
      question: 'Necesitas mejorar una tabla cargada en SAGPRO. ¿Qué prompt dará mejor resultado?',
      a: 'mejora mi tabla de unidades curriculares para que se vea bonita',
      b: 'Haz minimalista la tabla de Unidades Curriculares: quita badges decorativos y texto repetido, mantén contraste 4.5:1 y prioriza acciones clave.',
      correct: 'b',
      why: 'En tareas visuales, especificar qué quitar y qué prioridad mantener evita que la IA solo cambie colores al azar.'
    },
    {
      question: 'Quieres auditar el módulo Docentes antes de entregarlo. ¿Cuál evita romper el sistema?',
      a: 'Audita las validaciones de cliente y servidor en Docentes sin modificar código; entrega una tabla con hallazgos y casos de prueba prioritarios.',
      b: 'Revisa todo el módulo Docentes, corrige de una vez cualquier bug que encuentres, refactoriza los controladores y déjalo mucho más limpio y moderno.',
      correct: 'a',
      why: 'Aunque la opción B suena profesional, pedir “corrige todo y refactoriza” sin límites suele romper rutas y lógica existente. Primero auditar, luego decidir.'
    },
    {
      question: 'Al cambiar una relación de BD en Planificaciones, ¿qué prompt cuida mejor el código?',
      a: 'Crea el código para convertir técnicas y recursos en selects dinámicos, pon una consulta rápida en la vista Blade y bloquea el input con JavaScript.',
      b: 'Propón el diseño de tablas de catálogo para técnicas y recursos respetando MVC puro, sin SQL en controladores ni vistas, y sin borrar datos previos.',
      correct: 'b',
      why: 'Ambas piden lo mismo, pero la A mete consultas en la vista y solo valida en JS. La B protege la arquitectura MVC y los datos existentes.'
    },
    {
      question: 'Debes revisar 8 commits de un compañero antes de hacer merge. ¿Cuál te sirve más?',
      a: 'Analiza los últimos 8 commits de esta rama, resume qué módulos cambiaron y señala posibles conflictos o riesgos en máximo 6 puntos.',
      b: 'Actúa como desarrollador senior y haz una revisión exhaustiva línea por línea de todo el repositorio explicando cada archivo, clase y método en detalle.',
      correct: 'a',
      why: 'Más largo no es mejor: revisar todo el repo sin límite genera un muro de texto irrelevante. Acotar a los 8 commits y riesgos lo hace accionable.'
    },
    {
      question: 'Necesitas extraer materias desde un PDF de malla curricular. ¿Cuál enfoque conviene más?',
      a: 'Escríbeme de una vez la integración completa en Laravel usando una API de IA externa para leer el PDF de mallas y guardar todo directo en la base de datos.',
      b: 'Compara 3 formas de extraer materias y UC desde un PDF (parser local, OCR e IA), detallando precisión, costo y mantenimiento antes de programar nada.',
      correct: 'b',
      why: 'Guardar directo desde una API externa sin comparar alternativas mete un punto de fallo caro y frágil. Comparar primero ahorra horas de retrabajo.'
    }
  ];

  
  const ANATOMY_ITEMS = [
    {
      num: '01 · Rol',
      title: 'Dile quién debe ser',
      desc: 'Activar un rol concreto (coordinador, auditor QA, dev Laravel) cambia el nivel técnico, vocabulario y criterio de la respuesta.',
      rgb: '143, 217, 249',
      bad: 'revisa este formulario de profesores',
      good: 'Actúa como auditor QA especializado en sistemas académicos en Laravel...'
    },
    {
      num: '02 · Contexto',
      title: 'Explica tu proyecto real',
      desc: 'Mencionar el módulo, el stack y el problema real evita respuestas genéricas que no aplican a tus tablas ni rutas.',
      rgb: '169, 240, 147',
      bad: 'necesito evitar materias repetidas',
      good: 'En SAGPRO (Laravel + MySQL), si Deporte está en 10 semestres se duplica...'
    },
    {
      num: '03 · Restricciones',
      title: 'Pon límites claros',
      desc: 'Tu arma secreta: decirle qué NO hacer (sin badges, sin borrar datos, sin SQL en controladores) ahorra horas de correcciones.',
      rgb: '243, 169, 161',
      bad: 'diseña un dashboard moderno',
      good: 'Sin badges decorativos, sin efectos neón y respetando el patrón MVC puro.'
    },
    {
      num: '04 · Formato',
      title: 'Pide cómo quieres leerlo',
      desc: 'Indicar tabla, pasos numerados, checklist o JSON convierte un muro de texto en algo listo para usar o compartir.',
      rgb: '247, 213, 137',
      bad: 'explícame qué pruebas debo hacer',
      good: 'Entrega casos de prueba de éxito, error y permisos por rol en formato tabla.'
    }
  ];

  
  let currentSlide = 0;
  let activeView = 'stories'; 
  let isPlaying = false;
  let isWidescreen = false;
  let playTimer = null;
  let activeCategory = 'Todas';
  let searchQuery = '';

  
  let shuffledQuiz = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let lastRandomId = null;

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function prepareQuizDeck() {
    shuffledQuiz = shuffleArray(QUIZ_ROUNDS).map((round) => {
      const swap = Math.random() < 0.5;
      if (!swap) return { ...round };
      return {
        ...round,
        a: round.b,
        b: round.a,
        correct: round.correct === 'a' ? 'b' : 'a'
      };
    });
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
  }

  
  const body = document.body;
  const storyShell = document.getElementById('storyShell');
  const libraryShell = document.getElementById('libraryShell');
  const labShell = document.getElementById('labShell');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressRail = document.getElementById('progressRail');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const mobPrev = document.getElementById('mobPrev');
  const mobNext = document.getElementById('mobNext');
  const slideCounter = document.getElementById('slideCounter');
  const btnPlayPause = document.getElementById('btnPlayPause');
  const iconPlay = document.getElementById('iconPlay');
  const iconPause = document.getElementById('iconPause');
  const btnAudio = document.getElementById('btnAudio');
  const iconAudioOff = document.getElementById('iconAudioOff');
  const iconAudioOn = document.getElementById('iconAudioOn');
  const bgMusic = document.getElementById('bgMusic');
  const btnLibraryToggle = document.getElementById('btnLibraryToggle');
  const btnLabToggle = document.getElementById('btnLabToggle');
  const btnHome = document.getElementById('btnHome');
  const btnBackToStories = document.getElementById('btnBackToStories');
  const btnLabBack = document.getElementById('btnLabBack');
  const tapPrev = document.getElementById('tapPrev');
  const tapNext = document.getElementById('tapNext');
  const btnCopyTop1 = document.getElementById('btnCopyTop1');
  const top5List = document.getElementById('top5List');
  const topModulesList = document.getElementById('topModulesList');
  const topToolsList = document.getElementById('topToolsList');
  const hourStrip = document.getElementById('hourStrip');
  const obsessionCloud = document.getElementById('obsessionCloud');
  const genreBars = document.getElementById('genreBars');
  const filterTabs = document.getElementById('filterTabs');
  const promptsGrid = document.getElementById('promptsGrid');
  const searchInput = document.getElementById('searchInput');
  const resultsCount = document.getElementById('resultsCount');
  const shareModal = document.getElementById('shareModal');
  const btnShare = document.getElementById('btnShare');
  const btnDownloadSummary = document.getElementById('btnDownloadSummary');
  const btnRandomPrompt = document.getElementById('btnRandomPrompt');
  const btnWidescreen = document.getElementById('btnWidescreen');
  const iconExpand = document.getElementById('iconExpand');
  const iconCompress = document.getElementById('iconCompress');
  const btnCloseModal = document.getElementById('btnCloseModal');
  const qrImage = document.getElementById('qrImage');
  const qrFallback = document.getElementById('qrFallback');
  const shareUrlInput = document.getElementById('shareUrlInput');
  const btnCopyUrl = document.getElementById('btnCopyUrl');
  const toastEl = document.getElementById('toast');

  
  const labTabs = Array.from(document.querySelectorAll('.lab-tab'));
  const labPanelQuiz = document.getElementById('labPanelQuiz');
  const labPanelBuilder = document.getElementById('labPanelBuilder');
  const labPanelAnatomy = document.getElementById('labPanelAnatomy');
  const quizCard = document.getElementById('quizCard');
  const anatomyGrid = document.getElementById('anatomyGrid');
  const bRole = document.getElementById('bRole');
  const bModule = document.getElementById('bModule');
  const bGoal = document.getElementById('bGoal');
  const bConstraints = document.getElementById('bConstraints');
  const bFormat = document.getElementById('bFormat');
  const bOutput = document.getElementById('bOutput');
  const bQualityFill = document.getElementById('bQualityFill');
  const bQualityLabel = document.getElementById('bQualityLabel');
  const bStatsText = document.getElementById('bStatsText');
  const bCopyBtn = document.getElementById('bCopyBtn');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastTimeout = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  }

  async function copyText(text, successMsg = 'Prompt copiado al portapapeles') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(ok ? successMsg : 'No se pudo copiar automáticamente');
      return ok;
    }
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildProgressRail() {
    progressRail.innerHTML = '';
    progressRail.style.gridTemplateColumns = `repeat(${slides.length}, 1fr)`;
    slides.forEach((_, idx) => {
      const seg = document.createElement('button');
      seg.type = 'button';
      seg.className = 'progress-seg';
      seg.setAttribute('role', 'tab');
      seg.setAttribute('aria-label', `Ir a historia ${idx + 1}`);
      seg.addEventListener('click', () => goToSlide(idx));
      progressRail.appendChild(seg);
    });
  }

  function buildHourStrip() {
    const maxVal = Math.max(...HOURLY_COUNTS);
    hourStrip.innerHTML = HOURLY_COUNTS.map((val, h) => {
      const pct = val === 0 ? 4 : Math.max(12, Math.round((val / maxVal) * 100));
      return `<span class="hour-bar${h === 21 ? ' is-peak' : ''}" style="--h: ${pct}%;" title="${h}:00 — ${val} prompts"></span>`;
    }).join('');
  }

  function buildTop5List() {
    top5List.innerHTML = TOP_5_PROMPTS.map((item, i) => `
      <li>
        <button type="button" class="top-item" data-open-prompt="${item.id}">
          <span class="top-rank">${i + 1}</span>
          <span class="top-thumb" style="background: ${item.bg};">${item.code}</span>
          <span class="top-info">
            <strong>${item.title}</strong>
            <span>${item.subtitle}</span>
          </span>
        </button>
      </li>
    `).join('');
  }

  function buildTopToolsList() {
    if (!topToolsList) return;
    topToolsList.innerHTML = TOP_TOOLS.map((t, i) => `
      <li class="albums-clean-item">
        <span class="albums-clean-rank">${i + 1}</span>
        <img class="albums-clean-icon${t.full ? ' albums-clean-icon--full' : ''}" src="${t.icon}" alt="" aria-hidden="true">
        <div class="albums-clean-info">
          <strong>${escapeHtml(t.name)}</strong>
          <span>${escapeHtml(t.role)}</span>
        </div>
      </li>
    `).join('');
  }

  function buildTopModulesList() {
    topModulesList.innerHTML = TOP_MODULES.map((m, i) => `
      <li class="album-item">
        <span class="album-rank">${i + 1}</span>
        <div class="album-info">
          <strong>${m.name}</strong>
          <span>${m.meta}</span>
        </div>
        <span class="album-count">${m.count}</span>
      </li>
    `).join('');
  }

  function buildObsessionCloud() {
    obsessionCloud.innerHTML = OBSESSIONS.map((item) => `
      <div class="obsession-item obsession-item--${item.size}">
        <strong>${item.word}</strong>
        <span>${item.count}×</span>
      </div>
    `).join('');
  }

  function buildGenreBars() {
    const maxVal = Math.max(...CATEGORY_STATS.map((c) => c.count));
    genreBars.innerHTML = CATEGORY_STATS.map((c) => {
      const pct = Math.max(12, Math.round((c.count / maxVal) * 100));
      return `
        <div class="genre-row">
          <div class="genre-head">
            <strong>${c.name}</strong>
            <span>${c.count}</span>
          </div>
          <div class="genre-track">
            <div class="genre-fill" style="--w: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function formatNumber(n) {
    return n >= 1000 ? n.toLocaleString('en-US') : String(n);
  }

  function animateCounter(el) {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (el._rafId) cancelAnimationFrame(el._rafId);
    if (prefersReducedMotion) {
      el.textContent = formatNumber(target);
      return;
    }
    const start = performance.now();
    const duration = 560;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatNumber(t >= 1 ? target : Math.round(target * eased));
      if (t < 1) el._rafId = requestAnimationFrame(step);
      else el._rafId = null;
    };
    el._rafId = requestAnimationFrame(step);
  }

  function updateProgressUI() {
    const segs = Array.from(progressRail.children);
    segs.forEach((seg, idx) => {
      seg.classList.remove('is-done', 'is-current', 'is-playing');
      seg.setAttribute('aria-selected', String(idx === currentSlide));
      if (idx < currentSlide) seg.classList.add('is-done');
      if (idx === currentSlide) {
        seg.classList.add('is-current');
        if (isPlaying && !prefersReducedMotion) {
          void seg.offsetWidth;
          seg.classList.add('is-playing');
        }
      }
    });
  }

  function scheduleNext() {
    clearTimeout(playTimer);
    if (!isPlaying || activeView !== 'stories') return;
    playTimer = setTimeout(() => {
      if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1);
      else setPlaying(false);
    }, SLIDE_DURATION_MS);
  }

  // Single-deck exact 16-bar phrase loop (124.0 BPM, ZERO overlapping melodies)
  // First pass plays full track 0:00 -> bar 32 (61.94s). On end, jumps cleanly on
  // beat 1 of bar 16 (30.97s) — exact 16-bar musical phrase, no double audio.
  const BAR_SEC = (60 / 124) * 4;       // 1.93548387s
  const LOOP_START_SEC = 16 * BAR_SEC;  // 30.9677s (exact downbeat of bar 16)
  const LOOP_END_SEC = 32 * BAR_SEC;    // 61.9355s (exact end of bar 32)
  const TARGET_VOLUME = 0.52;

  let isMusicOn = false;
  let userMutedMusic = false;
  let masterFadeTimer = null;
  let loopMonitorId = null;

  function clearAudioTimers() {
    clearInterval(masterFadeTimer);
    clearInterval(loopMonitorId);
    masterFadeTimer = null;
    loopMonitorId = null;
  }

  function updateAudioUI() {
    if (!btnAudio) return;
    btnAudio.setAttribute('aria-pressed', String(isMusicOn));
    btnAudio.setAttribute('aria-label', isMusicOn ? 'Silenciar música' : 'Activar música');
    btnAudio.title = isMusicOn ? 'Silenciar música (M)' : 'Activar música (M)';
    btnAudio.classList.toggle('is-playing-music', isMusicOn);
    iconAudioOff.hidden = isMusicOn;
    iconAudioOn.hidden = !isMusicOn;
  }

  function startLoopMonitor() {
    clearInterval(loopMonitorId);
    loopMonitorId = setInterval(() => {
      if (!isMusicOn || !bgMusic || bgMusic.paused) return;
      // Trigger crisp beat-aligned jump right before bar 32 ends (no overlap, no silence)
      if (bgMusic.currentTime >= LOOP_END_SEC - 0.04) {
        bgMusic.currentTime = LOOP_START_SEC;
      }
    }, 15);
  }

  if (bgMusic) {
    bgMusic.addEventListener('ended', () => {
      if (!isMusicOn) return;
      bgMusic.currentTime = LOOP_START_SEC;
      bgMusic.play().catch(() => {});
    });
  }

  async function startMusic() {
    if (!bgMusic) return;
    clearInterval(masterFadeTimer);
    try {
      if (bgMusic.paused) {
        bgMusic.volume = 0;
        await bgMusic.play();
      }
      isMusicOn = true;
      updateAudioUI();
      startLoopMonitor();
      masterFadeTimer = setInterval(() => {
        if (!isMusicOn) {
          clearInterval(masterFadeTimer);
          return;
        }
        if (Math.abs(TARGET_VOLUME - bgMusic.volume) <= 0.03) {
          bgMusic.volume = TARGET_VOLUME;
          clearInterval(masterFadeTimer);
        } else {
          bgMusic.volume = Math.min(TARGET_VOLUME, bgMusic.volume + 0.04);
        }
      }, 30);
    } catch {
      isMusicOn = false;
      updateAudioUI();
    }
  }

  function stopMusic() {
    if (!bgMusic) return;
    isMusicOn = false;
    updateAudioUI();
    clearAudioTimers();
    const startVol = bgMusic.volume;
    const startMs = performance.now();
    masterFadeTimer = setInterval(() => {
      const t = Math.min(1, (performance.now() - startMs) / 260);
      bgMusic.volume = Math.max(0, startVol * (1 - t));
      if (t >= 1) {
        clearInterval(masterFadeTimer);
        bgMusic.pause();
      }
    }, 25);
  }

  function toggleMusic() {
    if (isMusicOn) {
      userMutedMusic = true;
      stopMusic();
    } else {
      userMutedMusic = false;
      startMusic();
    }
  }

  function setPlaying(next) {
    isPlaying = next && activeView === 'stories';
    btnPlayPause.setAttribute('aria-pressed', String(isPlaying));
    btnPlayPause.setAttribute('aria-label', isPlaying ? 'Pausar avance automático' : 'Reproducir avance automático');
    iconPlay.hidden = isPlaying;
    iconPause.hidden = !isPlaying;
    if (isPlaying && !userMutedMusic && !isMusicOn) {
      startMusic();
    }
    updateProgressUI();
    scheduleNext();
  }

  function setView(view) {
    activeView = view;
    setPlaying(false);

    body.classList.toggle('mode-library', view === 'library');
    body.classList.toggle('mode-lab', view === 'lab');

    storyShell.hidden = view !== 'stories';
    btnPrev.hidden = view !== 'stories';
    btnNext.hidden = view !== 'stories';
    libraryShell.hidden = view !== 'library';
    labShell.hidden = view !== 'lab';

    btnLibraryToggle.setAttribute('aria-pressed', String(view === 'library'));
    btnLabToggle.setAttribute('aria-pressed', String(view === 'lab'));

    if (view === 'stories') {
      body.dataset.theme = SLIDE_THEMES[currentSlide] || 'cover';
      updateProgressUI();
    } else if (view === 'library') {
      body.dataset.theme = 'cover';
    } else {
      body.dataset.theme = 'sky';
    }
  }

  function goToSlide(index) {
    if (activeView !== 'stories') setView('stories');
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    const prev = currentSlide;
    const goingBack = clamped < prev;
    currentSlide = clamped;

    const theme = SLIDE_THEMES[clamped] || 'cover';
    body.dataset.slide = String(clamped);
    body.dataset.theme = theme;

    slides.forEach((slide, idx) => {
      slide.classList.remove('is-leaving-next', 'is-leaving-prev', 'from-left');
      const active = idx === clamped;
      if (idx === prev && prev !== clamped && !prefersReducedMotion) {
        slide.classList.add(goingBack ? 'is-leaving-prev' : 'is-leaving-next');
      }
      if (active && goingBack && !prefersReducedMotion) {
        slide.classList.add('from-left');
        void slide.offsetWidth;
        slide.classList.remove('from-left');
      }
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      if (active) slide.querySelectorAll('[data-count]').forEach(animateCounter);
    });

    btnPrev.disabled = clamped === 0;
    btnNext.disabled = clamped === slides.length - 1;
    mobPrev.disabled = clamped === 0;
    mobNext.disabled = clamped === slides.length - 1;
    slideCounter.textContent = `${clamped + 1} / ${slides.length}`;

    updateProgressUI();
    scheduleNext();
  }

  function openLibrary(focusId = null) {
    setView('library');
    renderFilterTabs();
    renderPromptsGrid();

    if (focusId) {
      requestAnimationFrame(() => {
        const target = document.getElementById(`prompt-card-${focusId}`);
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
          target.classList.add('is-highlight');
          setTimeout(() => target.classList.remove('is-highlight'), 2600);
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }

  function openLab(tabName = 'quiz') {
    setView('lab');
    switchLabTab(tabName);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  // Library rendering
  function renderFilterTabs() {
    const categories = ['Todas', ...CATEGORY_STATS.map((c) => c.name)];
    filterTabs.innerHTML = categories.map((cat) => `
      <button
        type="button"
        class="filter-tab"
        role="tab"
        aria-selected="${cat === activeCategory}"
        data-category="${cat}"
      >${cat}</button>
    `).join('');

    filterTabs.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCategory = tab.dataset.category;
        renderFilterTabs();
        renderPromptsGrid();
      });
    });
  }

  function renderPromptsGrid() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PROMPTS_LIBRARY.filter((p) => {
      const catOk = activeCategory === 'Todas' || p.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.realPrompt.toLowerCase().includes(q) ||
        p.templatePrompt.toLowerCase().includes(q)
      );
    });

    resultsCount.textContent = filtered.length === 1
      ? 'Mostrando 1 prompt'
      : `Mostrando ${filtered.length} prompts`;

    if (filtered.length === 0) {
      promptsGrid.innerHTML = '<div class="empty-state">No hay prompts que coincidan con tu búsqueda. Prueba con otra palabra clave o categoría.</div>';
      return;
    }

    promptsGrid.innerHTML = filtered.map((p) => `
      <article class="prompt-card" id="prompt-card-${p.id}" style="--card-rgb: ${p.rgb};">
        <div class="card-top">
          <span class="card-cat">${escapeHtml(p.category)}</span>
          <span class="card-date">${escapeHtml(p.date)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(p.title)}</h3>
        <p class="card-desc">${escapeHtml(p.description)}</p>
        <div class="prompt-mode-tabs" role="tablist" aria-label="Versión del prompt">
          <button type="button" class="mode-tab is-active" data-mode="template" aria-selected="true">Plantilla</button>
          <button type="button" class="mode-tab" data-mode="real" aria-selected="false">Prompt real</button>
        </div>
        <pre class="prompt-code" data-role="code">${escapeHtml(p.templatePrompt)}</pre>
        <div class="card-actions">
          <span class="card-tool">${escapeHtml(p.tool)}</span>
          <button type="button" class="copy-btn" data-copy-id="${p.id}" data-active-mode="template">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copiar</span>
          </button>
        </div>
      </article>
    `).join('');

    promptsGrid.querySelectorAll('.prompt-card').forEach((card) => {
      const id = card.id.replace('prompt-card-', '');
      const promptObj = PROMPTS_LIBRARY.find((p) => p.id === id);
      const codeEl = card.querySelector('[data-role="code"]');
      const copyBtn = card.querySelector('.copy-btn');
      const tabs = card.querySelectorAll('.mode-tab');

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const mode = tab.dataset.mode;
          tabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', String(active));
          });
          codeEl.textContent = mode === 'real' ? promptObj.realPrompt : promptObj.templatePrompt;
          copyBtn.dataset.activeMode = mode;
        });
      });

      copyBtn.addEventListener('click', async () => {
        const mode = copyBtn.dataset.activeMode;
        const text = mode === 'real' ? promptObj.realPrompt : promptObj.templatePrompt;
        const ok = await copyText(text, mode === 'real' ? 'Prompt real copiado' : 'Plantilla copiada');
        if (ok) {
          copyBtn.classList.add('is-copied');
          const span = copyBtn.querySelector('span');
          span.textContent = 'Copiado';
          setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            span.textContent = 'Copiar';
          }, 1600);
        }
      });
    });
  }

  // DIDACTIC LAB: Tabs
  function switchLabTab(tabName) {
    labTabs.forEach((t) => {
      t.setAttribute('aria-selected', String(t.dataset.labTab === tabName));
    });
    labPanelQuiz.hidden = tabName !== 'quiz';
    labPanelBuilder.hidden = tabName !== 'builder';
    labPanelAnatomy.hidden = tabName !== 'anatomy';
    if (tabName === 'quiz') renderQuiz();
    if (tabName === 'builder') updateBuilder();
    if (tabName === 'anatomy') renderAnatomy();
  }

  // DIDACTIC LAB: Quiz (with shuffled order + subtle 5/5 confetti celebration)
  function spawnConfetti(container) {
    if (prefersReducedMotion) return;
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    layer.setAttribute('aria-hidden', 'true');
    const colors = ['#f4b2d4', '#aba8f8', '#a9f093', '#f7d589', '#8fd9f9', '#f3a9a1'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${8 + Math.random() * 84}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 140)}px`);
      piece.style.setProperty('--rot', `${Math.round(180 + Math.random() * 420)}deg`);
      piece.style.setProperty('--dur', `${(1.4 + Math.random() * 1.1).toFixed(2)}s`);
      piece.style.setProperty('--delay', `${(Math.random() * 0.35).toFixed(2)}s`);
      layer.appendChild(piece);
    }
    container.prepend(layer);
    setTimeout(() => layer.remove(), 3000);
  }

  function renderQuiz() {
    if (shuffledQuiz.length === 0) prepareQuizDeck();

    if (quizIndex >= shuffledQuiz.length) {
      const isPerfect = quizScore === shuffledQuiz.length;
      const rank = isPerfect
        ? 'Arquitecto Pragmático'
        : quizScore >= 3
          ? 'Constructor de Prompts'
          : 'Aprendiz de IA';
      quizCard.innerHTML = `
        <div class="quiz-finish" id="quizFinishBox">
          <p class="stat-sublabel">Resultado final</p>
          <p class="quiz-finish-score">${quizScore} / ${shuffledQuiz.length}</p>
          <h3 class="quiz-finish-rank">${rank}</h3>
          <p class="body-copy">${isPerfect ? '¡Puntuación perfecta! Tienes ojo de arquitecto para guiar a la IA.' : 'Ya sabes distinguir entre pedir algo vago y guiar a la IA con rol, contexto, restricciones y formato.'}</p>
          <div class="slide-cta-row">
            <button type="button" class="cta-primary" id="btnQuizRestart">Jugar de nuevo</button>
            <button type="button" class="cta-ghost" id="btnQuizToBuilder">Armar mi prompt</button>
          </div>
        </div>
      `;
      if (isPerfect) spawnConfetti(document.getElementById('quizFinishBox'));
      document.getElementById('btnQuizRestart').addEventListener('click', () => {
        prepareQuizDeck();
        renderQuiz();
      });
      document.getElementById('btnQuizToBuilder').addEventListener('click', () => switchLabTab('builder'));
      return;
    }

    const r = shuffledQuiz[quizIndex];
    quizCard.innerHTML = `
      <div class="quiz-top">
        <span class="quiz-step">Ronda ${quizIndex + 1} de ${shuffledQuiz.length}</span>
        <span class="quiz-score">Aciertos: ${quizScore}</span>
      </div>
      <h3 class="quiz-question">${escapeHtml(r.question)}</h3>
      <div class="quiz-options">
        <button type="button" class="quiz-option" data-pick="a">
          <span class="quiz-opt-label">Opción A</span>
          <span class="quiz-opt-text">${escapeHtml(r.a)}</span>
        </button>
        <button type="button" class="quiz-option" data-pick="b">
          <span class="quiz-opt-label">Opción B</span>
          <span class="quiz-opt-text">${escapeHtml(r.b)}</span>
        </button>
      </div>
      <div class="quiz-feedback" id="quizFeedback" hidden></div>
      <div class="quiz-actions" id="quizActions" hidden>
        <button type="button" class="cta-primary cta-primary--compact" id="btnQuizNext">
          ${quizIndex === shuffledQuiz.length - 1 ? 'Ver resultado' : 'Siguiente ronda'}
        </button>
      </div>
    `;

    if (!prefersReducedMotion) {
      quizCard.classList.remove('quiz-round-enter');
      void quizCard.offsetWidth;
      quizCard.classList.add('quiz-round-enter');
    }
    quizCard.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const pick = btn.dataset.pick;
        const isCorrect = pick === r.correct;
        if (isCorrect) quizScore += 1;

        quizCard.querySelectorAll('.quiz-option').forEach((opt) => {
          opt.disabled = true;
          if (opt.dataset.pick === r.correct) opt.classList.add('is-correct');
          else if (opt.dataset.pick === pick) opt.classList.add('is-wrong');
        });

        const fb = document.getElementById('quizFeedback');
        fb.hidden = false;
        fb.textContent = `${isCorrect ? '¡Exacto! ' : 'Buen intento. '}${r.why}`;
        document.getElementById('quizActions').hidden = false;
        quizCard.querySelector('.quiz-score').textContent = `Aciertos: ${quizScore}`;
      });
    });

    document.getElementById('btnQuizNext').addEventListener('click', () => {
      quizIndex += 1;
      quizAnswered = false;
      renderQuiz();
    });
  }

  // DIDACTIC LAB: Prompt Builder
  function updateBuilder() {
    const role = bRole.value;
    const mod = bModule.value;
    const goal = bGoal.value.trim() || 'mejorar el flujo principal del módulo';
    const selectedConstraints = Array.from(bConstraints.querySelectorAll('.constraint-chip.is-selected'))
      .map((c) => c.dataset.val);
    const fmt = bFormat.value;

    const constraintsText = selectedConstraints.length > 0
      ? ` Hazlo ${selectedConstraints.join(', ')}.`
      : '';
    const prompt = `Actúa como ${role}. En el módulo "${mod}" de SAGPRO, necesito ${goal}.${constraintsText} Entrégame la respuesta ${fmt}.`;

    bOutput.textContent = prompt;
    if (!prefersReducedMotion) {
      bOutput.classList.remove('is-updated');
      void bOutput.offsetWidth;
      bOutput.classList.add('is-updated');
    }
    const words = prompt.trim().split(/\s+/).length;
    const score = Math.min(100, 42 + selectedConstraints.length * 14 + (bGoal.value.trim().length > 15 ? 10 : 0));
    bQualityFill.style.width = `${score}%`;
    bQualityLabel.textContent = score >= 80 ? 'Poderoso' : score >= 60 ? 'Bueno' : 'Básico';
    bStatsText.textContent = `${words} palabras · ${selectedConstraints.length} restricciones`;
  }

  // DIDACTIC LAB: Anatomy
  function renderAnatomy() {
    anatomyGrid.innerHTML = ANATOMY_ITEMS.map((item) => `
      <article class="anatomy-card" style="--card-rgb: ${item.rgb};">
        <span class="anatomy-num">${escapeHtml(item.num)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
        <div class="anatomy-compare">
          <div class="anatomy-example anatomy-example--bad">
            <span>Débil</span>
            ${escapeHtml(item.bad)}
          </div>
          <div class="anatomy-example anatomy-example--good">
            <span>Poderoso</span>
            ${escapeHtml(item.good)}
          </div>
        </div>
      </article>
    `).join('');
  }

  // Share / QR Modal
  // Download Recap Slide as 1080×1920 PNG (pure Canvas 2D — zero external CDN deps)
  async function downloadSummaryPng() {
    const btn = btnDownloadSummary;
    btn.disabled = true;
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const W = 1080;
      const H = 1920;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Matte dark background
      ctx.fillStyle = '#151517';
      ctx.fillRect(0, 0, W, H);

      // Iridescent top aurora glow (rose / violet / sky)
      const blobs = [
        { x: W * 0.28, y: 80, r: 520, c1: 'rgba(168, 85, 247, 0.58)', c2: 'rgba(56, 189, 248, 0.0)' },
        { x: W * 0.72, y: 60, r: 490, c1: 'rgba(56, 189, 248, 0.52)', c2: 'rgba(244, 178, 212, 0.0)' },
        { x: W * 0.52, y: 120, r: 400, c1: 'rgba(244, 178, 212, 0.5)', c2: 'rgba(244, 178, 212, 0.0)' }
      ];
      blobs.forEach((b) => {
        const g = ctx.createRadialGradient(b.x, b.y, 20, b.x, b.y, b.r);
        g.addColorStop(0, b.c1);
        g.addColorStop(1, b.c2);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, 720);
      });

      const accent = '#f4b2d4';
      const displayFont = '"Outfit", "Plus Jakarta Sans", system-ui, sans-serif';
      const bodyFont = '"Plus Jakarta Sans", system-ui, sans-serif';

      // Title
      ctx.textAlign = 'center';
      ctx.fillStyle = accent;
      ctx.font = `800 58px ${displayFont}`;
      ctx.fillText('Tu 2026 en Resumen', W / 2, 430);

      // Hero metrics row: 302 | 24
      ctx.fillStyle = accent;
      ctx.font = `900 164px ${displayFont}`;
      ctx.fillText('302', W * 0.28, 690);
      ctx.fillText('24', W * 0.72, 690);

      ctx.fillStyle = 'rgba(245,245,247,0.82)';
      ctx.font = `600 34px ${bodyFont}`;
      ctx.fillText('Prompts', W * 0.28, 745);
      ctx.fillText('Sesiones', W * 0.72, 745);

      ctx.fillStyle = 'rgba(244,178,212,0.32)';
      ctx.fillRect(W / 2 - 1, 560, 2, 180);

      // Hairline
      ctx.fillStyle = 'rgba(244,178,212,0.28)';
      ctx.fillRect(108, 845, W - 216, 2);

      // 2-column lists
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(244,178,212,0.88)';
      ctx.font = `700 28px ${displayFont}`;
      ctx.fillText('TOP PROMPTS', 108, 925);
      ctx.fillText('TOP CATEGORÍAS', 575, 925);

      const leftList = ['UI minimalista', 'Mallas y UC', 'Aularios reales', 'Validación y QA', 'Planif. 4×25%'];
      const rightList = ['UI / UX y Temas', 'Docentes y Auth', 'Validación y QA', 'Mallas y UC', 'Planificaciones'];
      for (let i = 0; i < 5; i++) {
        const y = 1005 + i * 74;
        ctx.fillStyle = accent;
        ctx.font = `800 34px ${displayFont}`;
        ctx.fillText(String(i + 1), 108, y);
        ctx.fillText(String(i + 1), 575, y);

        ctx.fillStyle = '#f5f5f7';
        ctx.font = `700 36px ${bodyFont}`;
        ctx.fillText(leftList[i], 154, y);
        ctx.fillText(rightList[i], 621, y);
      }

      // Hairline
      ctx.fillStyle = 'rgba(244,178,212,0.28)';
      ctx.fillRect(108, 1385, W - 216, 2);

      // Bottom pair
      ctx.fillStyle = 'rgba(244,178,212,0.88)';
      ctx.font = `700 28px ${displayFont}`;
      ctx.fillText('MES PICO', 108, 1465);
      ctx.fillText('HORARIO', 575, 1465);

      ctx.fillStyle = accent;
      ctx.font = `900 62px ${displayFont}`;
      ctx.fillText('Noviembre', 108, 1540);
      ctx.fillText('21:00 Noct.', 575, 1540);

      // Footer brand
      ctx.textAlign = 'right';
      ctx.fillStyle = accent;
      ctx.font = `800 30px ${displayFont}`;
      ctx.fillText('SAGPRO · PROMPTS WRAPPED', W - 108, 1808);

      // Load real SAGPRO logo (optional safe draw)
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          try { ctx.drawImage(img, 108, 1732, 112, 112); } catch {}
          resolve();
        };
        img.onerror = resolve;
        img.src = 'assets/logocoord.png';
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'sagpro-prompts-wrapped-2026.png';
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Resumen descargado en PNG');
    } catch {
      showToast('Ábrelo desde XAMPP (http://localhost) para descargar el PNG');
    } finally {
      btn.disabled = false;
    }
  }

  function pickRandomPrompt() {
    const pool = PROMPTS_LIBRARY.filter((p) => p.id !== lastRandomId);
    const chosen = pool[Math.floor(Math.random() * pool.length)] || PROMPTS_LIBRARY[0];
    lastRandomId = chosen.id;
    activeCategory = 'Todas';
    searchQuery = '';
    searchInput.value = '';
    openLibrary(chosen.id);
    showToast(`Te tocó: ${chosen.title}`);
  }

  function openShareModal() {
    setPlaying(false);
    const url = window.location.href;
    const isRemote = /^https?:\/\//i.test(url) && !/^https?:\/\/(localhost|127\.0\.0\.1)/i.test(url);
    shareUrlInput.value = isRemote ? url : 'https://proyectouni331.github.io/sagpro-wrapped/';

    qrFallback.hidden = true;
    qrImage.hidden = false;
    qrImage.onerror = () => {
      qrImage.hidden = true;
      qrFallback.hidden = false;
    };
    qrImage.src = 'assets/qr-wrapped.png';

    shareModal.hidden = false;
    btnCloseModal.focus();
  }

  function setWidescreen(next, useNativeFs = true) {
    isWidescreen = next;
    body.classList.toggle('mode-widescreen', next);
    btnWidescreen.setAttribute('aria-pressed', String(next));
    btnWidescreen.setAttribute(
      'aria-label',
      next ? 'Salir de pantalla completa horizontal' : 'Modo pantalla completa horizontal'
    );
    btnWidescreen.title = next ? 'Salir de pantalla completa (F o Esc)' : 'Pantalla completa horizontal (F)';
    iconExpand.hidden = next;
    iconCompress.hidden = !next;

    if (useNativeFs) {
      if (next && !document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (!next && document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }

  function closeShareModal() {
    shareModal.hidden = true;
    btnShare.focus();
  }

  let touchStartX = 0;
  let touchStartY = 0;
  storyShell.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  storyShell.addEventListener('touchend', (e) => {
    if (activeView !== 'stories') return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0 && currentSlide < slides.length - 1) goToSlide(currentSlide + 1);
      if (dx > 0 && currentSlide > 0) goToSlide(currentSlide - 1);
    }
  }, { passive: true });

  // Events
  btnPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
  btnNext.addEventListener('click', () => goToSlide(currentSlide + 1));
  mobPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
  mobNext.addEventListener('click', () => goToSlide(currentSlide + 1));
  tapPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
  tapNext.addEventListener('click', () => goToSlide(currentSlide + 1));

  btnPlayPause.addEventListener('click', () => setPlaying(!isPlaying));
  btnAudio.addEventListener('click', toggleMusic);
  btnHome.addEventListener('click', () => goToSlide(0));
  btnBackToStories.addEventListener('click', () => setView('stories'));
  btnLabBack.addEventListener('click', () => setView('stories'));

  btnLibraryToggle.addEventListener('click', () => {
    if (activeView === 'library') setView('stories');
    else openLibrary();
  });

  btnLabToggle.addEventListener('click', () => {
    if (activeView === 'lab') setView('stories');
    else openLab('quiz');
  });

  document.addEventListener('click', (e) => {
    const goTrigger = e.target.closest('[data-go]');
    if (goTrigger) {
      const target = goTrigger.dataset.go;
      if (target === 'library') openLibrary();
      else if (target === 'lab') openLab('quiz');
      else {
        if (Number(target) === 1 && !userMutedMusic && !isMusicOn) startMusic();
        goToSlide(Number(target));
      }
      return;
    }
    const promptTrigger = e.target.closest('[data-open-prompt]');
    if (promptTrigger) {
      activeCategory = 'Todas';
      searchQuery = '';
      searchInput.value = '';
      openLibrary(promptTrigger.dataset.openPrompt);
    }
  });

  labTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchLabTab(tab.dataset.labTab));
  });

  [bRole, bModule, bFormat].forEach((el) => el.addEventListener('change', updateBuilder));
  bGoal.addEventListener('input', updateBuilder);
  bConstraints.querySelectorAll('.constraint-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
      updateBuilder();
    });
  });
  bCopyBtn.addEventListener('click', () => copyText(bOutput.textContent, 'Prompt personalizado copiado'));

  btnCopyTop1.addEventListener('click', () => {
    copyText(PROMPTS_LIBRARY[0].templatePrompt, 'Plantilla #1 copiada');
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderPromptsGrid();
  });

  btnDownloadSummary.addEventListener('click', downloadSummaryPng);
  btnRandomPrompt.addEventListener('click', pickRandomPrompt);
  btnShare.addEventListener('click', openShareModal);
  btnWidescreen.addEventListener('click', () => setWidescreen(!isWidescreen));
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isWidescreen) {
      setWidescreen(false, false);
    }
  });
  btnCloseModal.addEventListener('click', closeShareModal);
  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) closeShareModal();
  });
  btnCopyUrl.addEventListener('click', () => copyText(shareUrlInput.value, 'Enlace copiado'));

  document.addEventListener('keydown', (e) => {
    if (!shareModal.hidden) {
      if (e.key === 'Escape') closeShareModal();
      return;
    }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

    if (activeView === 'stories') {
      if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
      else if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
      else if (e.key === 'f' || e.key === 'F') setWidescreen(!isWidescreen);
      else if (e.key === 'm' || e.key === 'M') toggleMusic();
      else if (e.key === 'Escape' && isWidescreen) setWidescreen(false);
      else if (e.key === ' ') {
        e.preventDefault();
        setPlaying(!isPlaying);
      }
    } else if (e.key === 'f' || e.key === 'F') {
      setWidescreen(!isWidescreen);
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMusic();
    } else if (e.key === 'Escape') {
      setView('stories');
    }
  });

  // Init
  buildProgressRail();
  buildHourStrip();
  buildTop5List();
  buildTopModulesList();
  buildTopToolsList();
  buildObsessionCloud();
  buildGenreBars();
  updateBuilder();
  renderQuiz();
  renderAnatomy();
  goToSlide(0);
})();
