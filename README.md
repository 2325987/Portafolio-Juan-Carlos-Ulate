# Portafolio personal de Juan Carlos Ulate Cardenal

Proyecto universitario en React y Vite. Incluye diseño adaptable, tema claro y oscuro, interfaz en español, inglés, francés, italiano y alemán, presentación de Mecatix, NASS, Control Guía David, Control Guía Geovanny, Control Guías Elodia, Contabilidad y TimeCheck UTN, y fichas de proyecto.

## 1. Ejecutar en Windows

Descomprima el ZIP y abra en Visual Studio Code la carpeta **portafolio-juan-carlos**, donde está `package.json`. Abra Terminal > Nueva terminal.

```powershell
npm install
npm run dev
```

Ingrese a la dirección que muestra Vite, normalmente http://localhost:5173.

No necesita iniciar XAMPP ni crear una base de datos. El portafolio es un sitio estático.

Para compilar:

```powershell
npm run build
npm run preview
```

## 2. Personalizar

Edite `src/perfil.js` para cambiar los datos y enlaces manuales. La foto de perfil debe guardarse como `public/foto-perfil.png`. Para el PDF de su CV, coloque `public/curriculum.pdf` y cambie `curriculum: ''` por `curriculum: 'curriculum.pdf'`. No publique contraseñas ni datos personales que no desee hacer públicos. Revise también la información académica y la traducción de `src/textos.js` antes de publicar.

El botón de contacto abre el formulario de solicitud de proyecto. Los envíos se preparan en el programa de correo o WhatsApp del visitante y este debe confirmar el envío. Configure los destinos públicos en `correo` y `whatsapp` dentro de `src/perfil.js`; el número de WhatsApp debe incluir el código de país.

Al abrir el sitio, el carrusel consulta la API pública de GitHub y agrega automáticamente los repositorios públicos activos de `2325987`, excluyendo forks, repositorios archivados y el propio portafolio. No hace falta editar ni volver a publicar el portafolio al crear un repositorio nuevo. Los enlaces priorizan la URL homepage, luego la dirección de GitHub Pages cuando está habilitada y, si no hay sitio publicado, el repositorio. Los proyectos ya configurados conservan sus imágenes y detalles; los nuevos muestran su vista previa de GitHub cuando está disponible.

TimeCheck UTN conserva una representación conceptual hecha con CSS.

## 3. Subir a GitHub y publicar con GitHub Pages

1. Cree un repositorio nuevo llamado `portafolio` en GitHub. Elija **Public** y no inicialice con README, licencia ni .gitignore.
2. En la terminal de la carpeta del proyecto, use estos comandos. Sustituya TU_USUARIO por su usuario real de GitHub.

```powershell
git init
git add .
git commit -m "Crear portafolio personal en React y Vite"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/portafolio.git
git push -u origin main
```

Si Git solicita identidad, configure su nombre y correo con `git config --global user.name "Juan Carlos Ulate"` y `git config --global user.email "TU_CORREO"`, y repita el commit. Si GitHub solicita autenticación, siga el inicio de sesión de Git Credential Manager.

3. Entre al repositorio en GitHub > Settings > Pages.
4. En Build and deployment > Source seleccione **GitHub Actions**.
5. En Actions, si la publicación no empezó automáticamente, seleccione el workflow **Publicar portafolio en GitHub Pages**, presione Run workflow y elija main.
6. Espere a que termine correctamente. La URL aparecerá en Settings > Pages. Normalmente será `https://TU_USUARIO.github.io/portafolio/`.

El proyecto incluye el workflow en `.github/workflows/deploy.yml`. Vite está configurado con rutas relativas para funcionar bajo el nombre del repositorio.

## 4. Actualizar el sitio

Después de guardar sus cambios:

```powershell
git add .
git commit -m "Actualizar portafolio"
git push
```

GitHub Actions volverá a compilar y publicar el sitio. No es necesario subir `node_modules` ni `dist` al repositorio.
