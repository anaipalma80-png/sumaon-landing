# SUMAON Landing Page - Premium Next.js

¡Hola Ana! 👋

Tu landing page SUMAON está lista. Es **premium, futurística y fully funcional**.

## ¿Qué tienes?

✅ **Código completo Next.js 14** con Tailwind CSS  
✅ **Componentes profesionales** (Hero, Modules, Stats, Form, CTA, Footer)  
✅ **Formulario diagnóstico** conectado a Base44  
✅ **Diseño futurístico** (Naranja + Violeta + Negro)  
✅ **Responsive** (mobile, tablet, desktop)  
✅ **Listo para deployar**  

## Próximos pasos (5 minutos):

### PASO 1: Crear repo en GitHub

1. Ve a [github.com](https://github.com)
2. Login con `anaipalma80-png`
3. Click "New" → "New repository"
4. Nombre: `sumaon-landing`
5. **Public**
6. ❌ NO inicialices con README (ya tienes archivos)
7. Click "Create repository"

### PASO 2: Obtener el código

Te voy a dar un archivo `.zip` con todo el código. Descomprímelo en tu computadora.

### PASO 3: Subir a GitHub

Abre terminal en la carpeta descomprimida:

```bash
git remote add origin https://github.com/anaipalma80-png/sumaon-landing.git
git push -u origin main
```

### PASO 4: Desplegar a Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Login con GitHub
3. Click "New Project"
4. Selecciona `sumaon-landing`
5. Click "Deploy"

**¡En 2 minutos estará LIVE! 🎉**

### PASO 5: Conectar dominio

En Vercel, **Project Settings → Domains**:

1. Agrega `sumaon.com`
2. Copia nameservers de Vercel
3. En tu registrador (GoDaddy, Namecheap):
   - Ve a Nameservers
   - Reemplaza con los de Vercel
   - Espera 5-30 min

**¡Listo! Tu dominio apunta a Vercel.**

### PASO 6: Actualizar Calendly (cuando esté lista)

En `.env.local`, busca:
```
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/ana-palma/diagnosis
```

Reemplaza con tu URL real de Calendly. Luego:

```bash
git add .
git commit -m "Update Calendly URL"
git push
```

Vercel re-deploya automáticamente.

---

## Características Incluidas

### 🎨 Diseño Premium
- Tipografía gigante (56px headlines)
- Whitespace extremo (respira)
- Gradientes elegantes (no cyberpunk)
- Sombras y glows (profundidad)
- Hover effects (profesionales)

### 📱 Responsive
- Desktop (full layout)
- Tablet (2-column)
- Mobile (1-column, hamburger menu)

### 🔄 Interactividad
- Formulario diagnóstico (4 pasos)
- Conexión Base44 (datos guardados)
- Botones con hover effects
- Smooth scroll

### ⚡ Performance
- Next.js 14 (rápido)
- Tailwind CSS (optimizado)
- Vercel (CDN global)
- <3s page load

---

## Estructura de Carpetas

```
sumaon-landing/
├── app/
│   ├── layout.js          (Root)
│   ├── page.js            (Home)
│   └── globals.css        (Tailwind + custom)
├── components/
│   ├── Header.js
│   ├── HeroSection.js
│   ├── HowItWorks.js
│   ├── ModulesGrid.js
│   ├── StatsSection.js
│   ├── TrustSection.js
│   ├── DiagnosisForm.js
│   ├── FinalCTA.js
│   └── Footer.js
├── public/                (Assets futuros)
├── .env.local             (Environment)
├── .gitignore
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Personalización

### Cambiar colores
Edita `app/globals.css`:
```css
:root {
  --color-violet: #7C3AED;
  --color-orange: #E86A2C;
  --color-black: #0F172A;
  ...
}
```

### Cambiar textos
Edita componentes individuales en `components/`

### Agregar logos
En `components/TrustSection.js`, reemplaza placeholders con images reales

### Agregar testimonios
Agrega nueva sección en `app/page.js`

---

## Troubleshooting

**Error: "Cannot find module"**
→ Asegúrate que todos los componentes están en `components/`

**Formulario no se envía**
→ Verifica credenciales Base44 en `.env.local`

**Dominio no se conecta**
→ Espera 30 min para DNS propagation

**Cambios no aparecen**
→ Hace push a GitHub: `git push`
→ Vercel re-deploya automáticamente

---

## Costos

| Servicio | Costo |
|----------|-------|
| Vercel | Gratis (primeros $50) |
| Dominio | $12–15/año |
| Base44 | Ya pagado |
| **Total** | ~$15/año |

---

## Soporte

Si algo falla:

1. Abre console (F12 → Console)
2. Busca errores en rojo
3. Screenshot + error message
4. Avísame y lo arreglo

---

**¡Éxito! Tu landing SUMAON está lista para conquistar LATAM.** 🚀

Ana
