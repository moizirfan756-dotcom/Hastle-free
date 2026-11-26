import { CategoryInfo, ToolCategory, ToolItem } from '../../types';
import {
  CATEGORIES,
  TOOLS,
  getActiveTools,
  getPopularTools,
  getRelatedTools,
  getToolBySlug,
  getToolsByCategory,
} from '../tools/registry';
import { Language } from './translations';

interface CategoryTranslation {
  name: string;
  description: string;
}

interface ToolTranslation {
  name: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  badge?: string;
  keywords?: string[];
  instructions?: Array<{ step: number; title: string; description: string }>;
  useCases?: Array<{ title: string; description: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  technicalNotes?: string[];
}

export const CATEGORY_TRANSLATIONS_ES: Record<ToolCategory, CategoryTranslation> = {
  image: {
    name: 'Herramientas de Imagen',
    description:
      'Comprime, redimensiona, convierte, recorta y retoca imágenes directamente en tu navegador sin subir archivos.',
  },
  text: {
    name: 'Herramientas de Texto',
    description:
      'Cuenta palabras, convierte mayúsculas y minúsculas, elimina espacios sobrantes y transforma texto en tiempo real.',
  },
  calculators: {
    name: 'Calculadoras',
    description:
      'Cálculos instantáneos matemáticos, financieros, de edad y estadísticos con fórmulas paso a paso transparentes.',
  },
  pdf: {
    name: 'Herramientas PDF',
    description:
      'Próximas utilidades locales para documentos PDF, incluyendo unir, dividir y comprimir archivos.',
  },
  developer: {
    name: 'Herramientas de Desarrollo',
    description:
      'Próximas utilidades de productividad para programadores como formateo JSON, Base64 y generación de hashes.',
  },
};

export const TOOL_TRANSLATIONS_ES: Record<string, ToolTranslation> = {
  'image-compressor': {
    name: 'Compresor de Imágenes',
    categoryName: 'Herramientas de Imagen',
    shortDescription: 'Reduce el peso de tus imágenes hasta un 90% manteniendo una calidad visual nítida.',
    fullDescription:
      'Comprime imágenes JPEG, PNG y WebP directamente en tu navegador mediante compresión acelerada por Canvas. Compara tamaño antes y después en tiempo real.',
    badge: 'Popular',
    keywords: ['comprimir imagen', 'reducir foto', 'optimizar jpg', 'compresor png', 'bajar peso'],
    instructions: [
      {
        step: 1,
        title: 'Sube tu imagen',
        description: 'Arrastra y suelta tu archivo o selecciónalo desde tu dispositivo. Formatos: JPG, PNG, WebP.',
      },
      {
        step: 2,
        title: 'Ajusta la calidad',
        description: 'Usa el deslizador para equilibrar compresión y nitidez. Elige el formato de salida.',
      },
      {
        step: 3,
        title: 'Revisa y descarga',
        description: 'Compara los bytes ahorrados y la vista previa lado a lado, luego descarga tu imagen optimizada.',
      },
    ],
    useCases: [
      {
        title: 'Optimización de velocidad web',
        description: 'Acelera la carga de páginas reduciendo banners e ilustraciones sin pérdida visible.',
      },
      {
        title: 'Adjuntos de correo electrónico',
        description: 'Ajusta fotos pesadas por debajo de límites de 10 MB o 25 MB en proveedores de correo.',
      },
      {
        title: 'Portales y trámites en línea',
        description: 'Cumple fácilmente con topes estrictos de subida (ej. máx. 500 KB o 1 MB).',
      },
    ],
    faqs: [
      {
        question: '¿Se suben mis imágenes a un servidor remoto?',
        answer:
          'Nunca. Hastle Free ejecuta todo el procesamiento directamente en tu navegador con APIs HTML5 Canvas. Tus fotos jamás salen de tu dispositivo.',
      },
      {
        question: '¿Qué porcentaje de calidad recomiendan?',
        answer:
          'Entre 70% y 85% suele lograr una reducción de tamaño del 60–80% con una diferencia visual prácticamente imperceptible.',
      },
      {
        question: '¿Al comprimir un PNG se conserva la transparencia?',
        answer: 'Sí, si mantienes el formato de salida en PNG o WebP, el canal alfa se conserva por completo.',
      },
    ],
    technicalNotes: [
      'Ejecución local mediante HTMLCanvasElement.toBlob()',
      'Limpieza automática de memoria con URL.revokeObjectURL()',
      'Compatible con pantallas de alta densidad sin pérdida de resolución',
    ],
  },
  'image-resizer': {
    name: 'Redimensionador de Imágenes',
    categoryName: 'Herramientas de Imagen',
    shortDescription: 'Cambia el tamaño de tus fotos a píxeles exactos o formatos predefinidos sin deformarlas.',
    fullDescription:
      'Modifica dimensiones de imagen con precisión de píxel. Bloquea la relación de aspecto, elige tamaños para redes sociales o escala por porcentaje.',
    badge: 'Esencial',
    keywords: ['redimensionar imagen', 'cambiar tamaño foto', 'dimensiones pixeles', 'escalar imagen'],
    instructions: [
      { step: 1, title: 'Selecciona un archivo', description: 'Sube cualquier imagen desde tu computadora o teléfono.' },
      {
        step: 2,
        title: 'Elige las dimensiones',
        description: 'Escribe ancho/alto exactos, elige un formato (Full HD, Cuadrado, Banner) o escala por porcentaje.',
      },
      { step: 3, title: 'Exporta', description: 'Selecciona el formato de salida y descarga la imagen redimensionada.' },
    ],
    useCases: [
      {
        title: 'Perfiles de redes sociales',
        description: 'Ajusta avatares y portadas a 1080×1080, 1200×630 o 1920×1080 píxeles.',
      },
      {
        title: 'Fotos de productos para tiendas',
        description: 'Estandariza miniaturas de catálogo con dimensiones uniformes en todo tu comercio.',
      },
      {
        title: 'Trámites y documentos',
        description: 'Cumple con requisitos exactos para pasaportes, visas o formularios de empleo.',
      },
    ],
    faqs: [
      {
        question: '¿Redimensionar estirará o deformará mi foto?',
        answer:
          'Por defecto está activada la opción de bloquear relación de aspecto para escalar proporcionalmente sin distorsión.',
      },
      {
        question: '¿Puedo agrandar una foto pequeña?',
        answer:
          'Sí, aunque ten en cuenta que ampliar píxeles por encima de la resolución original puede suavizar la nitidez.',
      },
    ],
  },
  'jpg-to-png': {
    name: 'Conversor JPG a PNG',
    categoryName: 'Herramientas de Imagen',
    shortDescription: 'Convierte imágenes JPG en archivos PNG sin pérdida listos para diseño y edición.',
    fullDescription:
      'Transforma fotografías JPG al formato universal PNG directamente en el navegador. Ideal para compatibilidad con editores gráficos.',
    keywords: ['jpg a png', 'jpeg a png', 'convertir jpg', 'conversor de imagen'],
    instructions: [
      { step: 1, title: 'Sube tu JPG', description: 'Selecciona o arrastra tu archivo .jpg o .jpeg a la zona de carga.' },
      { step: 2, title: 'Verifica la vista previa', description: 'Revisa el resultado en tiempo real y sus dimensiones.' },
      { step: 3, title: 'Descarga el PNG', description: 'Haz clic en descargar para guardar el archivo PNG al instante.' },
    ],
    useCases: [
      {
        title: 'Compatibilidad entre plataformas',
        description: 'Muchos programas de diseño y formularios exigen archivos en formato PNG.',
      },
      {
        title: 'Edición gráfica por capas',
        description: 'Prepara imágenes base antes de editarlas en Figma o Photoshop sin recompresiones.',
      },
    ],
    faqs: [
      {
        question: '¿Convertir JPG a PNG recupera calidad perdida?',
        answer:
          'No. PNG conserva exactamente los datos visuales existentes para futuras ediciones, pero no puede reconstruir detalles perdidos en la compresión JPEG original.',
      },
      {
        question: '¿Por qué el archivo PNG pesa más que el JPG?',
        answer:
          'PNG utiliza compresión sin pérdida (Deflate/LZ77), que prioriza la fidelidad exacta de cada píxel sobre la reducción agresiva.',
      },
    ],
  },
  'webp-converter': {
    name: 'Conversor a WebP',
    categoryName: 'Herramientas de Imagen',
    shortDescription: 'Convierte fotos al formato moderno WebP para lograr archivos más de un 30% más ligeros.',
    fullDescription:
      'Convierte imágenes JPEG, PNG y GIF a WebP. Logra mejor compresión y sitios web más rápidos sin sacrificar calidad visual.',
    keywords: ['webp', 'png a webp', 'jpg a webp', 'convertir a webp', 'formato web'],
    instructions: [
      { step: 1, title: 'Agrega imágenes', description: 'Sube gráficos estándar JPG, PNG o BMP.' },
      { step: 2, title: 'Ajusta la compresión', description: 'Elige la calidad WebP deseada entre 10% y 100%.' },
      { step: 3, title: 'Descarga WebP', description: 'Descarga al instante tu imagen ligera de nueva generación.' },
    ],
    useCases: [
      {
        title: 'Core Web Vitals de Google',
        description: 'Cumple la recomendación de Lighthouse de servir imágenes en formatos de próxima generación.',
      },
      {
        title: 'Recursos para apps móviles',
        description: 'Reduce drásticamente el tamaño de paquetes de recursos gráficos.',
      },
    ],
    faqs: [
      {
        question: '¿WebP es compatible con los navegadores modernos?',
        answer: 'Sí, Chrome, Safari, Firefox, Edge y navegadores móviles iOS/Android soportan WebP de forma nativa.',
      },
      {
        question: '¿WebP admite fondos transparentes?',
        answer: 'Sí, WebP soporta transparencia alfa de 8 bits igual que PNG con un tamaño mucho menor.',
      },
    ],
  },
  'image-cropper': {
    name: 'Recortador de Imágenes',
    categoryName: 'Herramientas de Imagen',
    shortDescription: 'Recorta áreas no deseadas con controles interactivos y proporciones preestablecidas.',
    fullDescription:
      'Recorta fotos con precisión. Elige entre relaciones populares (1:1, 4:3, 16:9, 9:16, 3:2) o ajusta libremente los bordes.',
    keywords: ['recortar imagen', 'cortar foto', 'recorte cuadrado', 'relacion de aspecto'],
    instructions: [
      { step: 1, title: 'Carga la imagen', description: 'Arrastra y suelta o elige tu imagen desde tus archivos locales.' },
      {
        step: 2,
        title: 'Ajusta el marco de recorte',
        description: 'Arrastra las esquinas o elige una proporción como 1:1 Cuadrado o 16:9 Panorámico.',
      },
      { step: 3, title: 'Exporta el recorte', description: 'Revisa la vista previa en vivo y descarga tu imagen recortada.' },
    ],
    useCases: [
      { title: 'Fotos de perfil y avatares', description: 'Encuadra retratos en formato 1:1 para redes sociales.' },
      { title: 'Miniaturas de video', description: 'Recorta capturas en proporción panorámica estándar 16:9.' },
      { title: 'Historias y fondos móviles', description: 'Adapta fotos horizontales al formato vertical 9:16.' },
    ],
    faqs: [
      {
        question: '¿Se mantiene la calidad original al recortar?',
        answer: 'Sí, la región recortada se extrae directamente de los píxeles originales sin pérdida adicional.',
      },
    ],
  },
  'watermark-remover': {
    name: 'Eliminador de Marcas de Agua',
    categoryName: 'Herramientas de Imagen',
    shortDescription: 'Elimina sellos o marcas de fecha mediante restauración local sensible a bordes.',
    fullDescription:
      'Borra sellos de fecha, pequeñas marcas de agua o imperfecciones de imágenes propias o autorizadas mediante difusión local en el navegador.',
    keywords: ['quitar marca de agua', 'borrar sello', 'eliminar fecha foto', 'retocar foto'],
    instructions: [
      { step: 1, title: 'Sube una imagen autorizada', description: 'Selecciona una foto propia o que tengas permiso legal para editar.' },
      { step: 2, title: 'Marca el área deseada', description: 'Usa el cuadro o pincel para señalar la marca de agua o fecha.' },
      {
        step: 3,
        title: 'Aplica y exporta',
        description: 'Haz clic en eliminar para sintetizar píxeles circundantes, compara Antes/Después y descarga.',
      },
    ],
    useCases: [
      {
        title: 'Eliminar fechas de cámara',
        description: 'Limpia sellos de fecha digitales en fotos familiares y de viajes.',
      },
      {
        title: 'Borradores con licencia',
        description: 'Limpia vistas previas en activos adquiridos o aprobados.',
      },
      {
        title: 'Manchas de polvo del sensor',
        description: 'Borra pequeñas motas o imperfecciones en cielos y paisajes.',
      },
    ],
    faqs: [
      {
        question: '¿Cómo funciona la técnica de eliminación?',
        answer:
          'Aplica un algoritmo local sensible a los bordes que muestrea texturas vecinas con difusión bilineal multipaso.',
      },
      {
        question: '¿Cuáles son las limitaciones reales?',
        answer:
          'Funciona mejor en fondos uniformes, degradados o texturas suaves. Sobre rostros o geometría compleja puede verse un ligero suavizado.',
      },
      {
        question: '¿Respeta los derechos de autor?',
        answer:
          'Sí. Está diseñado únicamente para retoque legítimo de imágenes propias o autorizadas.',
      },
    ],
    technicalNotes: [
      'Manipulación de píxeles 100% local en HTML5 Canvas',
      'Difusión de Laplace multipaso sensible a bordes',
      'Historial Deshacer/Rehacer sin almacenamiento en servidor',
    ],
  },
  'word-counter': {
    name: 'Contador de Palabras',
    categoryName: 'Herramientas de Texto',
    shortDescription: 'Conteo en vivo de palabras, caracteres, oraciones, párrafos y tiempo de lectura.',
    fullDescription:
      'Análisis completo de texto en tiempo real. Calcula palabras exactas, caracteres con y sin espacios, oraciones, párrafos y palabras clave.',
    badge: 'Popular',
    keywords: ['contador de palabras', 'contar palabras', 'tiempo de lectura', 'estadisticas texto'],
    instructions: [
      { step: 1, title: 'Escribe o pega texto', description: 'Introduce tu texto directamente en el editor.' },
      {
        step: 2,
        title: 'Consulta métricas en vivo',
        description: 'Las métricas de palabras, caracteres, oraciones y tiempo de lectura se actualizan al instante.',
      },
      { step: 3, title: 'Analiza o copia', description: 'Revisa las palabras clave más frecuentes o copia el texto con un clic.' },
    ],
    useCases: [
      {
        title: 'Ensayos académicos y tesis',
        description: 'Mantén tus trabajos dentro de los límites exactos exigidos por profesores.',
      },
      {
        title: 'Redacción SEO y blogs',
        description: 'Compara la extensión de artículos y estima el tiempo de lectura ideal.',
      },
      {
        title: 'Discursos y presentaciones',
        description: 'Calcula la duración hablada aproximada (~130 palabras por minuto).',
      },
    ],
    faqs: [
      {
        question: '¿Cómo se calcula el tiempo de lectura?',
        answer: 'Se calcula usando el promedio estándar de lectura silenciosa de 200 palabras por minuto.',
      },
      {
        question: '¿Las palabras con guion cuentan como una o dos?',
        answer: 'Las palabras compuestas con guion cuentan como una sola palabra siguiendo estándares editoriales.',
      },
    ],
  },
  'character-counter': {
    name: 'Contador de Caracteres',
    categoryName: 'Herramientas de Texto',
    shortDescription: 'Cuenta caracteres con/sin espacios y verifica límites para X, Instagram y SMS.',
    fullDescription:
      'Controla la longitud exacta de caracteres con barras de progreso para redes sociales, metadescripciones SEO y segmentos SMS.',
    keywords: ['contador de caracteres', 'contar letras', 'limite twitter', 'longitud sms'],
    instructions: [
      { step: 1, title: 'Ingresa el texto', description: 'Escribe o pega tu borrador o publicación.' },
      {
        step: 2,
        title: 'Revisa límites sociales',
        description: 'Observa las barras en vivo para X (Twitter), Instagram, LinkedIn y SMS.',
      },
      { step: 3, title: 'Copia el texto', description: 'Copia tu texto optimizado al portapapeles listo para publicar.' },
    ],
    useCases: [
      { title: 'Publicaciones en X', description: 'Mantén tus mensajes dentro del límite de 280 caracteres.' },
      { title: 'Metadescripciones SEO', description: 'Ajusta títulos bajo 60 caracteres y descripciones bajo 160.' },
      { title: 'Campañas por SMS', description: 'Evita cobros por múltiples segmentos manteniendo tus envíos en 160 caracteres.' },
    ],
    faqs: [
      {
        question: '¿Los espacios cuentan como caracteres?',
        answer: 'Se muestran ambos totales claramente: caracteres totales (con espacios) y caracteres sin espacios.',
      },
    ],
  },
  'case-converter': {
    name: 'Conversor de Mayúsculas',
    categoryName: 'Herramientas de Texto',
    shortDescription: 'Convierte texto a MAYÚSCULAS, minúsculas, Título, Oración y camelCase al instante.',
    fullDescription:
      'Cambia entre formatos tipográficos con un clic: MAYÚSCULAS, minúsculas, Formato Título, Tipo Oración, camelCase, snake_case y kebab-case.',
    keywords: ['mayusculas a minusculas', 'convertir texto', 'title case', 'camelcase'],
    instructions: [
      { step: 1, title: 'Pega tu texto', description: 'Introduce cualquier texto o nombre de variable en el área.' },
      { step: 2, title: 'Elige el formato', description: 'Haz clic en MAYÚSCULAS, minúsculas, Título, camelCase, snake_case, etc.' },
      { step: 3, title: 'Copia el resultado', description: 'Copia el texto transformado al portapapeles o reinicia cuando quieras.' },
    ],
    useCases: [
      { title: 'Titulares de artículos', description: 'Estandariza encabezados y subtítulos de blog rápidamente.' },
      { title: 'Recuperar texto con Bloq Mayús', description: 'Corrige un párrafo escrito por accidente en mayúsculas sin volver a teclear.' },
      { title: 'Variables de código', description: 'Convierte identificadores entre snake_case, camelCase y kebab-case.' },
    ],
    faqs: [
      {
        question: '¿Cómo trata el formato Título a las palabras cortas?',
        answer: 'Mantiene artículos y preposiciones menores en minúscula salvo al inicio o al final.',
      },
    ],
  },
  'remove-extra-spaces': {
    name: 'Eliminar Espacios Extra',
    categoryName: 'Herramientas de Texto',
    shortDescription: 'Limpia texto desordenado quitando espacios dobles, líneas vacías y saltos sobrantes.',
    fullDescription:
      'Depura textos copiados: colapsa espacios repetidos, elimina espacios al inicio o final, quita líneas en blanco y normaliza tabulaciones.',
    keywords: ['quitar espacios', 'limpiar texto', 'eliminar lineas vacias', 'espacios dobles'],
    instructions: [
      { step: 1, title: 'Pega el contenido', description: 'Pega texto extraído de archivos PDF, OCR o hojas de cálculo.' },
      {
        step: 2,
        title: 'Configura las reglas',
        description: 'Activa opciones para colapsar espacios, recortar líneas o quitar filas vacías.',
      },
      { step: 3, title: 'Copia o descarga', description: 'Copia el texto limpio o descárgalo como archivo .txt.' },
    ],
    useCases: [
      { title: 'Texto copiado de PDF', description: 'Corrige saltos e indentaciones irregulares al copiar desde lectores PDF.' },
      { title: 'Limpieza para hojas de cálculo', description: 'Normaliza nombres y direcciones antes de importar datos.' },
      { title: 'Código y Markdown', description: 'Elimina espacios sobrantes al final de líneas en documentos técnicos.' },
    ],
    faqs: [
      {
        question: '¿Esta herramienta cambia mis palabras o puntuación?',
        answer: 'No. Únicamente procesa caracteres en blanco (espacios, tabulaciones y saltos vacíos).',
      },
    ],
  },
  'text-reverser': {
    name: 'Inversor de Texto',
    categoryName: 'Herramientas de Texto',
    shortDescription: 'Invierte caracteres, el orden de palabras o el orden de líneas fácilmente.',
    fullDescription:
      'Herramienta versátil para invertir texto: invierte letras, orden de palabras, líneas o genera texto volteado cabeza abajo.',
    keywords: ['invertir texto', 'texto al reves', 'invertir palabras', 'palindromo'],
    instructions: [
      { step: 1, title: 'Ingresa el texto', description: 'Escribe o pega la cadena que deseas invertir.' },
      { step: 2, title: 'Elige el modo', description: 'Selecciona invertir caracteres, palabras, líneas o texto volteado.' },
      { step: 3, title: 'Copia el resultado', description: 'Copia el resultado invertido o verifica palíndromos.' },
    ],
    useCases: [
      { title: 'Verificación de palíndromos', description: 'Comprueba si una palabra o frase se lee igual al derecho y al revés.' },
      { title: 'Tipografía creativa', description: 'Crea textos invertidos para biografías o perfiles sociales.' },
      { title: 'Invertir listas o registros', description: 'Cambia el orden cronológico de líneas de texto al instante.' },
    ],
    faqs: [
      {
        question: '¿Invertir palabras mantiene la ortografía de cada palabra?',
        answer: 'Sí, en modo invertir palabras solo cambia el orden de las palabras sin voltear sus letras.',
      },
    ],
  },
  'percentage-calculator': {
    name: 'Calculadora de Porcentajes',
    categoryName: 'Calculadoras',
    shortDescription: 'Calcula el porcentaje de un número, proporciones y aumento o disminución porcentual.',
    fullDescription:
      'Cálculos porcentuales precisos en tres modos: ¿cuánto es X% de Y?, ¿X qué % es de Y? y variación porcentual con fórmula detallada.',
    badge: 'Popular',
    keywords: ['calculadora de porcentajes', 'sacar porcentaje', 'aumento porcentual', 'descuento'],
    instructions: [
      { step: 1, title: 'Elige el modo de cálculo', description: 'Selecciona “X% de Y”, “X qué % es de Y” o “Cambio porcentual”.' },
      { step: 2, title: 'Introduce los valores', description: 'Ingresa tus números (admite decimales y negativos).' },
      { step: 3, title: 'Revisa la solución', description: 'Visualiza el resultado exacto junto con la fórmula matemática paso a paso.' },
    ],
    useCases: [
      { title: 'Impuestos y propinas', description: 'Calcula rápidamente un IVA o una propina sobre cualquier monto.' },
      { title: 'Crecimiento financiero', description: 'Obtén variaciones porcentuales de ingresos, ventas o inversiones.' },
      { title: 'Calificaciones escolares', description: 'Convierte puntajes de exámenes (ej. 47 de 60) a porcentaje.' },
    ],
    faqs: [
      {
        question: '¿Cómo se calcula el cambio porcentual?',
        answer: 'Con la fórmula: ((Valor Nuevo - Valor Anterior) / |Valor Anterior|) × 100%.',
      },
      {
        question: '¿Qué pasa si el denominador es cero?',
        answer: 'La división entre cero no está definida; la calculadora lo detecta y muestra un aviso claro.',
      },
    ],
    technicalNotes: [
      'Corrección de redondeo IEEE-754 de alta precisión',
      'Protección contra división por cero',
      'Fórmula paso a paso visible en todo momento',
    ],
  },
  'discount-calculator': {
    name: 'Calculadora de Descuentos',
    categoryName: 'Calculadoras',
    shortDescription: 'Calcula precios finales en oferta, ahorro total, cupones acumulables e impuestos.',
    fullDescription:
      'Conoce el precio final tras rebajas. Soporta doble descuento apilado (ej. 20% + 10% adicional), impuestos y moneda personalizada.',
    keywords: ['calculadora de descuentos', 'precio con descuento', 'rebajas', 'cupones'],
    instructions: [
      { step: 1, title: 'Ingresa el precio original', description: 'Escribe el precio de etiqueta del producto.' },
      { step: 2, title: 'Indica descuentos e impuesto', description: 'Introduce el % de descuento, cupón adicional e impuesto opcional.' },
      { step: 3, title: 'Revisa el desglose', description: 'Observa el ahorro total, impuesto y precio final al instante.' },
    ],
    useCases: [
      { title: 'Compras en rebajas', description: 'Calcula exactamente cuánto pagarás en caja antes de comprar.' },
      { title: 'Promociones comerciales', description: 'Planifica rebajas en tienda y comprueba el precio neto.' },
    ],
    faqs: [
      {
        question: '¿Cómo funcionan los descuentos acumulados (ej. 20% + 10%)?',
        answer: 'Se aplican secuencialmente: primero el 20% sobre el total y luego el 10% sobre el subtotal ya rebajado.',
      },
    ],
  },
  'age-calculator': {
    name: 'Calculadora de Edad',
    categoryName: 'Calculadoras',
    shortDescription: 'Calcula tu edad exacta en años, meses y días, días vividos y próximo cumpleaños.',
    fullDescription:
      'Calcula tu edad cronológica exacta hasta hoy o una fecha personalizada, incluyendo total de días, horas vividas y cuenta regresiva.',
    keywords: ['calculadora de edad', 'cuantos años tengo', 'dias vividos', 'proximo cumpleaños'],
    instructions: [
      { step: 1, title: 'Elige fecha de nacimiento', description: 'Selecciona año, mes y día.' },
      { step: 2, title: 'Fecha de referencia', description: 'Usa la fecha de hoy o elige cualquier otra fecha.' },
      { step: 3, title: 'Consulta el desglose', description: 'Mira tu edad en años, meses, días, horas vividas y próximo cumpleaños.' },
    ],
    useCases: [
      { title: 'Trámites y elegibilidad', description: 'Verifica la edad exacta para inscripciones escolares o licencias.' },
      { title: 'Celebraciones especiales', description: 'Descubre cuándo cumples 10,000 o 20,000 días de vida.' },
    ],
    faqs: [
      {
        question: '¿Tiene en cuenta los años bisiestos?',
        answer: 'Sí, utiliza cálculos exactos del calendario gregoriano incluyendo el 29 de febrero.',
      },
      {
        question: '¿Se guarda mi fecha de nacimiento?',
        answer: 'Nunca. El cálculo se ejecuta localmente en tu navegador.',
      },
    ],
  },
  'average-calculator': {
    name: 'Calculadora de Promedio',
    categoryName: 'Calculadoras',
    shortDescription: 'Calcula media aritmética, mediana, moda, suma, rango y desviación estándar.',
    fullDescription:
      'Análisis estadístico rápido. Pega números separados por comas, espacios o saltos de línea para obtener media, mediana, moda y desviación.',
    keywords: ['calculadora de promedio', 'media', 'mediana', 'moda', 'desviacion estandar'],
    instructions: [
      { step: 1, title: 'Ingresa los números', description: 'Escribe o pega números separados por comas, espacios o líneas.' },
      { step: 2, title: 'Consulta las estadísticas', description: 'Todos los indicadores se recalculan en tiempo real.' },
      { step: 3, title: 'Copia el resumen', description: 'Copia la tabla de resultados o los números ordenados.' },
    ],
    useCases: [
      { title: 'Promedios escolares', description: 'Calcula promedios de calificaciones o notas finales.' },
      { title: 'Datos científicos', description: 'Obtén media y desviación estándar en experimentos.' },
      { title: 'Métricas comerciales', description: 'Analiza ventas promedio o tiempos de respuesta.' },
    ],
    faqs: [
      {
        question: '¿Cuál es la diferencia entre Media y Mediana?',
        answer: 'La Media es el promedio aritmético; la Mediana es el valor central ordenado y resiste valores extremos.',
      },
    ],
  },
  'profit-margin-calculator': {
    name: 'Calculadora de Margen de Ganancia',
    categoryName: 'Calculadoras',
    shortDescription: 'Calcula ganancia bruta, porcentaje de margen, markup y precio de venta objetivo.',
    fullDescription:
      'Domina los precios de venta. Calcula ganancia bruta, margen (%) y recargo/markup (%) o determina el precio necesario según un margen deseado.',
    badge: 'Negocios',
    keywords: ['margen de ganancia', 'markup', 'ganancia bruta', 'precio de venta'],
    instructions: [
      { step: 1, title: 'Ingresa costo e ingreso', description: 'Escribe el costo unitario y el precio de venta.' },
      { step: 2, title: 'O usa margen objetivo', description: 'Cambia de modo para calcular el precio ideal según tu margen meta.' },
      { step: 3, title: 'Compara Margen vs Markup', description: 'Consulta la tabla comparativa entre ambos indicadores.' },
    ],
    useCases: [
      { title: 'Precios en comercio electrónico', description: 'Fija precios rentables después de costos mayoristas.' },
      { title: 'Propuestas freelance y agencias', description: 'Asegura tarifas que cubran costos y generen utilidad.' },
      { title: 'Costeo en restaurantes', description: 'Estandariza precios de menú frente a objetivos de margen bruto.' },
    ],
    faqs: [
      {
        question: '¿En qué se diferencian el Margen y el Markup?',
        answer:
          'El Margen es la ganancia sobre el precio de venta (Ganancia / Ingreso × 100). El Markup es la ganancia sobre el costo (Ganancia / Costo × 100).',
      },
    ],
  },
  'pdf-compressor': {
    name: 'Compresor de PDF',
    categoryName: 'Herramientas PDF',
    shortDescription: 'Próxima herramienta local para reducir el peso de documentos PDF.',
    fullDescription:
      'Nuestro próximo compresor de PDF optimizará elementos vectoriales e imágenes directamente en tu navegador sin subir archivos.',
    keywords: ['comprimir pdf', 'reducir pdf'],
  },
  'pdf-merge': {
    name: 'Unir PDF',
    categoryName: 'Herramientas PDF',
    shortDescription: 'Próxima herramienta para combinar múltiples documentos PDF en un solo archivo.',
    fullDescription:
      'Reordena, combina y une varios archivos PDF localmente en tu computadora con total privacidad.',
    keywords: ['unir pdf', 'combinar pdf'],
  },
  'json-formatter': {
    name: 'Formateador y Validador JSON',
    categoryName: 'Herramientas de Desarrollo',
    shortDescription: 'Próxima utilidad para embellecer, minificar y validar estructuras JSON.',
    fullDescription:
      'Detecta errores de sintaxis, formatea objetos anidados y minifica JSON directamente en tu navegador.',
    keywords: ['formatear json', 'validar json'],
  },
  'base64-converter': {
    name: 'Codificador / Decodificador Base64',
    categoryName: 'Herramientas de Desarrollo',
    shortDescription: 'Próxima utilidad para convertir texto e imágenes hacia y desde Base64.',
    fullDescription:
      'Codifica y decodifica cadenas de texto, blobs binarios y URIs de datos directamente en el navegador.',
    keywords: ['base64', 'codificar base64'],
  },
};

export function localizeCategory(cat: CategoryInfo, language: Language): CategoryInfo {
  if (language === 'en') return cat;
  const translated = CATEGORY_TRANSLATIONS_ES[cat.id];
  if (!translated) return cat;
  return {
    ...cat,
    name: translated.name,
    description: translated.description,
  };
}

export function localizeTool(tool: ToolItem, language: Language): ToolItem {
  if (language === 'en') return tool;
  const translated = TOOL_TRANSLATIONS_ES[tool.slug];
  if (!translated) return tool;
  return {
    ...tool,
    name: translated.name,
    categoryName: translated.categoryName,
    shortDescription: translated.shortDescription,
    fullDescription: translated.fullDescription,
    badge: translated.badge ?? tool.badge,
    instructions: translated.instructions ?? tool.instructions,
    useCases: translated.useCases ?? tool.useCases,
    faqs: translated.faqs ?? tool.faqs,
    technicalNotes: translated.technicalNotes ?? tool.technicalNotes,
  };
}

export function getLocalizedCategories(language: Language): CategoryInfo[] {
  return CATEGORIES.map((c) => localizeCategory(c, language));
}

export function getLocalizedActiveTools(language: Language): ToolItem[] {
  return getActiveTools().map((t) => localizeTool(t, language));
}

export function getLocalizedPopularTools(language: Language): ToolItem[] {
  return getPopularTools().map((t) => localizeTool(t, language));
}

export function getLocalizedToolsByCategory(category: ToolCategory, language: Language): ToolItem[] {
  return getToolsByCategory(category).map((t) => localizeTool(t, language));
}

export function getLocalizedToolBySlug(slug: string, language: Language): ToolItem | undefined {
  const tool = getToolBySlug(slug);
  return tool ? localizeTool(tool, language) : undefined;
}

export function getLocalizedRelatedTools(currentToolId: string, language: Language, limit = 3): ToolItem[] {
  return getRelatedTools(currentToolId, limit).map((t) => localizeTool(t, language));
}

export function searchLocalizedTools(query: string, language: Language): ToolItem[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  return TOOLS.filter((t) => {
    const localized = localizeTool(t, language);
    const esMeta = TOOL_TRANSLATIONS_ES[t.slug];

    if (t.name.toLowerCase().includes(clean)) return true;
    if (localized.name.toLowerCase().includes(clean)) return true;
    if (t.shortDescription.toLowerCase().includes(clean)) return true;
    if (localized.shortDescription.toLowerCase().includes(clean)) return true;
    if (t.categoryName.toLowerCase().includes(clean)) return true;
    if (localized.categoryName.toLowerCase().includes(clean)) return true;
    if (t.keywords.some((k) => k.toLowerCase().includes(clean))) return true;
    if (esMeta?.keywords?.some((k) => k.toLowerCase().includes(clean))) return true;
    return false;
  }).map((t) => localizeTool(t, language));
}
