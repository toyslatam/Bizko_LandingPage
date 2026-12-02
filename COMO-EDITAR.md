# ✏️ Cómo editar tu landing (sin saber programar)

Esta guía es para cambiar lo del día a día **sin pelear con el código**.
Casi todo lo importante está en **un solo archivo**: `assets/config.js`.

---

## 1. Cambiar WhatsApp, correo o dominio

Abre **`assets/config.js`** y edita estas líneas (solo lo que está entre comillas):

```js
whatsapp: "573116521878",            // tu WhatsApp (solo números, con código de país, sin +)
email: "holabizkoapp@outlook.com",   // tu correo
domain: "plataformabizko.online",    // tu dominio (sin https://)
```

Guarda y súbelo. ✅ Con eso cambian **todos** los botones de WhatsApp, correo y el
formulario de la página a la vez.

> Ejemplo: si tu WhatsApp es +57 300 123 4567 → escribe `"573001234567"`.

---

## 2. Cambiar los precios de los planes

En el mismo `assets/config.js`:

```js
plans: {
  basico:  { m: 5,  y: 4  },   // m = precio mensual · y = precio anual (por mes)
  negocio: { m: 9,  y: 7  },
  pro:     { m: 20, y: 16 }
}
```

Cambia el número y listo. El precio se actualiza **a la vez** en las tarjetas de
Precios **y** en la tabla de Comparación (ya no hay que cambiarlo en dos lugares).

---

## 3. Cambiar textos (títulos, descripciones, preguntas)

Los textos viven en **`index.html`**. Está ordenado por secciones con comentarios
tipo `<!-- ===== PRECIOS ===== -->`. Para encontrar algo:

1. Abre `index.html`.
2. Usa **Buscar** (Ctrl+F) y escribe un trozo del texto que quieres cambiar.
3. Edita **solo el texto**, sin tocar los `<` `>` de alrededor.

Sitios útiles para buscar:
- Preguntas frecuentes → busca `FAQ` o la pregunta.
- Beneficios, módulos, "cómo funciona" → busca el título de la sección.

---

## 4. Cambiar los colores de la marca

Los colores están en **`assets/styles.css`**, arriba del todo, en `:root`
(ej. `--violet-500`, `--coral`). Cambia el código de color (ej. `#8b7cf6`) y
afecta todo el sitio de forma consistente.

---

## 5. Imágenes de marketing (Instagram, reels)

Están en `assets/ig/`. **No** se usan en la página web; son tus piezas para redes.
Puedes borrarlas del repo si quieres aligerar, pero no afectan el sitio.

---

## ¿Cómo subo los cambios?

Si editas desde GitHub (en el navegador): abres el archivo → ✏️ (editar) →
cambias → **Commit changes**. En 1–2 minutos el sitio se actualiza solo.

---

**Regla de oro:** cambia solo lo que está entre comillas o entre `>` y `<`.
Si algo se ve raro, deshaz el cambio y vuelve a intentar. 🙂
