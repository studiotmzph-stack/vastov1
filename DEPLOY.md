# Subir el funnel de Vasto

Carpeta:

```
C:\Users\zapat\Desktop\VASTO-FUNNEL
```

Es estático: no hay build, no hay npm, no hay variables de entorno.

## GitHub

```powershell
$git = "C:\Users\zapat\AppData\Local\GitHubDesktop\app-3.5.6\resources\app\git\cmd\git.exe"
Set-Location "C:\Users\zapat\Desktop\VASTO-FUNNEL"
& $git init
& $git add -A
& $git commit -m "Funnel Vasto"
& $git remote add origin https://github.com/TU-USUARIO/vasto-funnel.git
& $git branch -M main
& $git push -u origin main
```

## Vercel

- Import Git Repository → `vasto-funnel`
- Framework Preset: **Other**
- Build Command: vacío
- Output Directory: vacío
- Root Directory: `./`

O arrastrar el contenido de la carpeta a la pestaña Deploy.

## Antes de publicar

- [ ] WhatsApp real en `js/data.js`
- [ ] Zona de trabajo confirmada
- [ ] Precios por etapa (o decisión de no mostrarlos)
- [ ] Link de Cal.com
- [ ] Keywords definidas y comentario fijado en IG
- [ ] Link de la bio apuntando al deployment
