# Guía de Despliegue — Sweet Medical

## Tecnologías utilizadas
- **Frontend:** React — desplegado en Vercel
- **Backend:** Node.js + Express — desplegado en Render
- **Base de datos:** MongoDB Atlas
- **Contenedores:** Docker + Docker Compose (desarrollo local)
- **CI/CD:** GitHub Actions + Cypress

---

## Prerequisitos
- Cuenta en [GitHub](https://github.com) con acceso a la organización `ddsw-mn`
- Cuenta en [Render](https://render.com)
- Cuenta en [Vercel](https://vercel.com)
- Cuenta en [MongoDB Atlas](https://cloud.mongodb.com)
- Node.js 20+
- Docker y Docker Compose (opcional, para desarrollo local)

---

## Primer despliegue

### 1. Base de datos (MongoDB Atlas)

1. Crear cuenta en [MongoDB Atlas](https://cloud.mongodb.com)
2. Crear un cluster gratuito (M0)
3. En **Database Access** → crear usuario con contraseña
4. En **Network Access** → agregar `0.0.0.0/0` para permitir conexiones desde cualquier IP
5. En **Connect** → **Drivers** → copiar el string de conexión:
   ```
   mongodb+srv://<usuario>:<password>@cluster0.xxxxx.mongodb.net/sweet-medical?retryWrites=true&w=majority&appName=Cluster0
   ```
6. Cargar datos iniciales con `mongorestore`:
   ```bash
   mongorestore --uri="<string-de-conexion>" --db=sweet-medical ./backup/sweet-medical
   ```

---

### 2. Backend (Render)

1. Entrar a [Render](https://render.com) y crear cuenta
2. Click en **New** → **Web Service**
3. Conectar el repo `ddsw-mn/2026-1c-backend-mn-grupo-01`
4. Configurar:
   - **Branch:** `main`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node src/server.js`
5. Agregar variables de entorno:
   ```
   MONGODB_URI=<string-de-conexion-atlas>
   MONGODB_DB_NAME=sweet-medical
   JWT_SECRET=sweetmedical2026secretkey
   PORT=3000
   ```
6. Click en **Deploy**
7. Verificar que el servicio esté activo en:
   ```
   https://two026-1c-backend-mn-grupo-01.onrender.com/healthcheck
   ```
   Debe devolver `{"status": "ok"}`

---

### 3. Frontend (Vercel)

1. Entrar a [Vercel](https://vercel.com) y crear cuenta con GitHub
2. Click en **Add New Project** → **Import Git Repository**
3. Seleccionar el repo `ddsw-mn/2026-1c-frontend-mn-grupo-01`
4. Configurar:
   - **Framework Preset:** Create React App
   - **Root Directory:** `client`
5. Agregar variable de entorno:
   ```
   REACT_APP_API_URL=https://two026-1c-backend-mn-grupo-01.onrender.com
   ```
6. Click en **Deploy**
7. La app queda disponible en:
   ```
   https://2026-1c-frontend-mn-grupo-01.vercel.app
   ```

---

### 4. CI/CD (GitHub Actions + Cypress)

1. En el repo del frontend ir a **Settings** → **Secrets and variables** → **Actions**
2. Agregar secret:
   - **Name:** `CYPRESS_RECORD_KEY`
   - **Value:** `<tu-cypress-record-key>`
3. El archivo `.github/workflows/cypress.yml` ya está en el repo y corre automáticamente en cada push

---

## Nueva release (actualizar producción)

### Backend

1. Hacer los cambios en la rama `dev`
2. Verificar que todo funcione localmente
3. Mergear a `main`:
   ```bash
   git checkout main
   git merge dev
   git push origin main
   ```
4. Render detecta el push y redeploya automáticamente
5. Verificar en:
   ```
   https://two026-1c-backend-mn-grupo-01.onrender.com/healthcheck
   ```

### Frontend

1. Hacer los cambios en la rama `dev`
2. Verificar que los tests E2E pasen:
   ```bash
   cd client
   npx cypress run --record --key <cypress-record-key>
   ```
3. Mergear a `main`:
   ```bash
   git checkout main
   git merge dev
   git push origin main
   ```
4. Vercel detecta el push y redeploya automáticamente
5. GitHub Actions corre los tests de Cypress automáticamente
6. Verificar en:
   ```
   https://2026-1c-frontend-mn-grupo-01.vercel.app
   ```

---

## Desarrollo local con Docker

### Levantar todo el stack local

**Backend + MongoDB:**
```bash
cd 2026-1c-backend-mn-grupo-01
docker-compose up
```
El backend queda disponible en `http://localhost:3000`

**Frontend:**
```bash
cd 2026-1c-frontend-mn-grupo-01
docker-compose up
```
El frontend queda disponible en `http://localhost:3001`

### Sin Docker

**Backend:**
```bash
cd 2026-1c-backend-mn-grupo-01
npm install
npm start
```

**Frontend:**
```bash
cd 2026-1c-frontend-mn-grupo-01/client
npm install
npm start
```

---

## Sincronizar datos locales a Atlas

Si se agregan datos localmente y se quieren subir a producción:

```bash
# Exportar de local
mongodump --uri="mongodb://root:secret@localhost:27017/?authSource=admin" --db=sweet-medical --out=./backup

# Importar a Atlas (--drop borra los datos anteriores)
mongorestore --uri="mongodb+srv://ltome_db_user:<password>@cluster0.x9bxg3s.mongodb.net/sweet-medical" --db=sweet-medical ./backup/sweet-medical --drop
```

---

## Consideraciones importantes

- Render en el plan gratuito **apaga el servidor** después de 15 minutos sin requests. El primer request puede tardar 30-60 segundos en responder.
- Las variables de entorno de React se **hornean durante el build** — si se cambia `REACT_APP_API_URL` hay que hacer un nuevo deploy.
- Nunca pushear el archivo `.env` al repositorio.
- El `CYPRESS_RECORD_KEY` es secreto — nunca exponerlo en el código.