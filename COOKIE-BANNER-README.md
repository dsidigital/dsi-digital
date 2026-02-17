# 🍪 Banner de Consentimiento de Cookies - DSI Digital

Sistema completo de gestión de consentimiento de cookies conforme a la normativa de la **AEPD** (Agencia Española de Protección de Datos).

## 📋 Características Principales

✅ **Cumplimiento AEPD**: Tres botones con igual peso visual (Aceptar, Rechazar, Configurar)  
✅ **Multilingüe**: Soporte completo para Español e Inglés  
✅ **Persistencia**: Almacenamiento de preferencias durante 12 meses en localStorage  
✅ **Responsivo**: Diseño optimizado para móvil, tablet y escritorio  
✅ **Accesible**: Alto contraste y navegación por teclado  
✅ **Modal de Configuración**: Panel detallado para gestionar cookies individualmente  

---

## 🚀 Integración en Páginas Existentes

### Paso 1: Agregar los Estilos CSS

Añade este enlace en el `<head>` de tus páginas HTML:

```html
<!-- Cookie Banner Styles -->
<link rel="stylesheet" href="css/cookie-banner.css">
```

### Paso 2: Agregar el HTML del Banner

Incluye el contenido de `components/cookie-banner.html` justo antes del cierre de `</body>`:

```html
    <!-- Cookie Consent Banner -->
    <!-- [Copiar todo el contenido de components/cookie-banner.html aquí] -->
    
    <!-- Scripts -->
    <script src="js/cookie-consent.js"></script>
</body>
</html>
```

### Paso 3: Agregar el Script JavaScript

Añade este script justo antes del cierre de `</body>` (después del banner):

```html
<script src="js/cookie-consent.js"></script>
```

### Paso 4: Agregar Animaciones CSS (si no existen)

Asegúrate de tener estas animaciones en tu CSS:

```css
@keyframes slide-up {
    from {
        opacity: 0;
        transform: translateY(100%);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-slide-up {
    animation: slide-up 0.5s ease-out forwards;
}
```

### Paso 5: Agregar Traducciones al Sistema i18n

Si tu página ya tiene un sistema de traducciones, añade estas claves:

```javascript
const translations = {
    en: {
        "cookie-banner-title": "Cookie Usage",
        "cookie-banner-text": "We use our own and third-party cookies for technical and analytical purposes. You can accept all cookies, reject them, or configure them according to your preferences.",
        "cookie-banner-link": "Read more",
        "cookie-btn-accept": "Accept all",
        "cookie-btn-reject": "Reject",
        "cookie-btn-configure": "Configure",
        "cookie-modal-title": "Cookie Settings",
        "cookie-modal-desc": "Customize your cookie preferences. Technical cookies are necessary and cannot be disabled.",
        "cookie-modal-tech-title": "Technical Cookies",
        "cookie-modal-tech-desc": "Necessary for the basic functioning of the website. Cannot be disabled.",
        "cookie-modal-analytics-title": "Analytical Cookies",
        "cookie-modal-analytics-desc": "Help us understand how visitors interact with the website to improve the experience.",
        "cookie-modal-info": "You can change your preferences at any time from the footer link or by reviewing our Cookies Policy.",
        "cookie-modal-save": "Save Preferences",
        "cookie-modal-accept-all": "Accept All",
        "footer-cookie-settings": "Cookie Settings"
    },
    es: {
        "cookie-banner-title": "Uso de Cookies",
        "cookie-banner-text": "Utilizamos cookies propias y de terceros para fines técnicos y analíticos. Puede aceptar todas las cookies, rechazarlas o configurarlas según sus preferencias.",
        "cookie-banner-link": "Leer más",
        "cookie-btn-accept": "Aceptar todas",
        "cookie-btn-reject": "Rechazar",
        "cookie-btn-configure": "Configurar",
        "cookie-modal-title": "Configuración de Cookies",
        "cookie-modal-desc": "Personalice sus preferencias de cookies. Las cookies técnicas son necesarias y no pueden desactivarse.",
        "cookie-modal-tech-title": "Cookies Técnicas",
        "cookie-modal-tech-desc": "Necesarias para el funcionamiento básico del sitio web. No pueden desactivarse.",
        "cookie-modal-analytics-title": "Cookies Analíticas",
        "cookie-modal-analytics-desc": "Nos ayudan a entender cómo los visitantes interactúan con el sitio web para mejorar la experiencia.",
        "cookie-modal-info": "Puede cambiar sus preferencias en cualquier momento desde el enlace en el pie de página o revisando nuestra Política de Cookies.",
        "cookie-modal-save": "Guardar Preferencias",
        "cookie-modal-accept-all": "Aceptar Todas",
        "footer-cookie-settings": "Configurar Cookies"
    }
};
```

### Paso 6: Agregar Enlace en el Footer

Añade este enlace en el footer de tu página para que los usuarios puedan reabrir el modal:

```html
<button onclick="openCookieModal()" class="hover:text-white transition-colors text-left" data-i18n="footer-cookie-settings">
    Configurar Cookies
</button>
```

---

## 📂 Estructura de Archivos

```
main/
├── css/
│   └── cookie-banner.css          # Estilos del banner y modal
├── js/
│   └── cookie-consent.js          # Lógica de gestión de cookies
├── components/
│   └── cookie-banner.html         # HTML del banner y modal
└── COOKIE-BANNER-README.md        # Este archivo
```

---

## 🔧 Personalización

### Colores

Los colores principales se definen con clases de Tailwind CSS:

- **Color primario**: `electric-blue` (#0066FF)
- **Fondo oscuro**: `slate-900` (#0F172A)
- **Bordes**: `slate-700` (#334155)

Para cambiar los colores, modifica las clases en `components/cookie-banner.html`.

### Duración del Consentimiento

Por defecto, el consentimiento dura **12 meses**. Para cambiar esto, edita la línea en `js/cookie-consent.js`:

```javascript
const monthsInMillis = 12 * 30 * 24 * 60 * 60 * 1000; // Cambiar el 12 por los meses deseados
```

### Enlaces

Los enlaces a la política de cookies apuntan a `politica-cookies.html`. Ajusta las rutas según tu estructura:

```html
<a href="main/politica-cookies.html" class="text-electric-blue hover:underline font-semibold">
```

---

## 🎯 Funcionalidades

### Funciones Principales

1. **`acceptAllCookies()`**: Acepta todas las cookies (técnicas y analíticas)
2. **`rejectAllCookies()`**: Rechaza cookies opcionales (solo técnicas)
3. **`savePreferences()`**: Guarda las preferencias personalizadas
4. **`openCookieModal()`**: Abre el modal de configuración
5. **`closeCookieModal()`**: Cierra el modal de configuración

### localStorage

El sistema guarda tres valores:

```javascript
localStorage.setItem('cookie_consent', 'accepted' | 'rejected' | 'customized');
localStorage.setItem('cookie_consent_date', new Date().toISOString());
localStorage.setItem('analytics_cookies', 'true' | 'false');
```

---

## 🔌 Integración con Google Analytics

Para integrar con Google Analytics (o cualquier herramienta analítica), modifica la función `applyPreferences()` en `js/cookie-consent.js`:

```javascript
function applyPreferences() {
    const analyticsConsent = localStorage.getItem('analytics_cookies');
    analyticsEnabled = analyticsConsent === 'true';
    
    if (analyticsEnabled) {
        // Inicializar Google Analytics
        gtag('consent', 'update', {
            'analytics_storage': 'granted'
        });
        console.log('✓ Analytics cookies enabled');
    } else {
        gtag('consent', 'update', {
            'analytics_storage': 'denied'
        });
        console.log('✗ Analytics cookies disabled');
    }
}
```

---

## ✅ Páginas Ya Integradas

El banner de cookies ya está completamente integrado en:

- ✅ `index.html`
- ✅ `main/politica-cookies.html`

---

## 📱 Responsividad

El banner se adapta automáticamente a diferentes tamaños de pantalla:

- **Móvil**: Botones apilados verticalmente, ancho completo
- **Tablet**: Botones en fila, diseño compacto
- **Escritorio**: Diseño horizontal con máximo aprovechamiento del espacio

---

## 🔒 Cumplimiento Legal (AEPD)

✅ **Consentimiento informado**: Texto claro sobre el uso de cookies  
✅ **Opciones equitativas**: Los tres botones tienen el mismo peso visual  
✅ **Rechazo fácil**: Botón de rechazo visible y accesible  
✅ **Configuración granular**: Modal con opciones por categoría  
✅ **Revocación**: Enlace en el footer para cambiar preferencias  
✅ **Persistencia**: Almacenamiento durante 12 meses  
✅ **Enlace a política**: Acceso directo a información detallada  

---

## 🛠️ Soporte

Para cualquier problema o consulta sobre el banner de cookies:

- **Email**: info@dsidigital.es
- **Documentación**: Este archivo README

---

## 📄 Licencia

© 2026 Data Stream Insights S.L. - Todos los derechos reservados
