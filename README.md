# 🎨 **TuWebYa – Frontend (React + Vite)**

## 📝 **Project Overview**
El frontend de TuWebYa está diseñado para ofrecer una experiencia **simple, clara y directa**, pensada para usuarios que necesitan rellenar un formulario, crear su cuenta y acceder a su panel sin complicaciones.

La idea principal era construir una interfaz:

- **Monocromática**, limpia y profesional  
- **Fácil de navegar**, sin ruido visual  
- **Con flujos automáticos**, como el login automático tras completar el formulario  
- **Totalmente conectada al backend** para gestionar usuarios, formularios y proyectos  

Este frontend funciona como la capa visual del ecosistema TuWebYa, comunicándose con la API mediante JWT.

---

# 🌐 **Repository**
👉 **Backend Repository:**  
[https://github.com/Viid21/S5_02_WebHostingProject.git](https://github.com/Viid21/S5_02_WebHostingProject.git)

👉 **Frontend Repository (conectado a esta API):**  
[https://github.com/Viid21/S5_02_WebHostingProject_frontend.git](https://github.com/Viid21/S5_02_WebHostingProject_frontend.git)

---

# 🧩 **Business Logic & UX Decisions**

### ✔️ **1. Diseño monocromático**
El objetivo era transmitir profesionalidad y simplicidad.  
Por eso se optó por:

- Paleta de grises  
- Tipografía clara  
- Componentes minimalistas  
- Jerarquía visual muy marcada  

Nada de colores estridentes ni elementos que distraigan.

---

### ✔️ **2. Flujo guiado y sin fricción**
El usuario no tiene que pensar demasiado.  
La app lo lleva paso a paso:

1. Rellena el formulario inicial  
2. Se crea su cuenta automáticamente  
3. Se inicia sesión sin pedirle nada más  
4. Accede directamente a su panel  

Este flujo reduce abandonos y hace la experiencia más fluida.

---

### ✔️ **3. Autenticación automática**
Cuando el usuario completa el formulario:

- Se crea su usuario en el backend  
- Se genera un JWT  
- El frontend lo guarda  
- El usuario entra directamente a su área privada  

Sin pantallas intermedias, sin pasos extra.

---

### ✔️ **4. Panel del usuario**
Una vez dentro, el usuario puede:

- Ver su formulario  
- Editarlo  
- Consultar su proyecto asignado  
- Revisar su información personal  

Todo conectado en tiempo real con el backend.

---

# 🔗 **Conexión con el Backend**

El frontend se comunica con la API mediante:

```
VITE_API_URL=http://localhost:8080
```

Todas las peticiones incluyen el **JWT** generado por el backend.

---

# 🚀 **Run the Frontend**

### Instalar dependencias
```bash
npm install
```

### Ejecutar en modo desarrollo
```bash
npm run dev
```

### Compilar para producción
```bash
npm run build
```

### Previsualizar build
```bash
npm run preview
```

---

# 🛠️ **Tecnologías principales**
Sin entrar en detalles técnicos innecesarios:

- **React + Vite** para velocidad y simplicidad  
- **React Router** para navegación fluida  
- **Context / Hooks** para manejar autenticación y estado  
- **Fetch API** para comunicar con el backend  

---

# 🧪 **Testing manual**
Puedes probar la app simplemente entrando a:

```
http://localhost:5173
```

(El puerto puede variar según tu entorno.)

---

# 🧱 **Estructura general del frontend**

```
src/
 ├── components/     → UI reutilizable
 ├── pages/          → Pantallas principales
 ├── hooks/          → Lógica de autenticación y estado
 ├── services/       → Llamadas a la API
 ├── context/        → AuthContext
 └── styles/         → Estilos globales
```

---

# ✅ **Conclusion**

El frontend de TuWebYa está construido para ser:

- **Limpio**
- **Minimalista**
- **Intuitivo**
- **Automático**
- **Totalmente integrado con el backend**

Una interfaz pensada para que el usuario entre, rellene su información y acceda a su panel sin complicaciones.
