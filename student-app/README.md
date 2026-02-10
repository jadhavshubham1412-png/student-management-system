# 🎓 Student Management System

A modern, beautiful student management system with **Glassmorphism UI** and **Purple-themed design**. Built with Flask, MySQL, Docker, and Kubernetes.

![Python](https://img.shields.io/badge/Python-3.11-blue)
![Flask](https://img.shields.io/badge/Flask-3.0-green)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Ready-purple)

## ✨ Features

- 🎨 **Stunning Glassmorphism UI** with purple color scheme
- ➕ **Add Student** - Create new student records with validation
- 👁️ **View Student** - Detailed student profile view
- ✏️ **Update Student** - Edit and modify student information
- 🗑️ **Delete Student** - Remove student records with confirmation
- 📊 **Dashboard** - Overview of all students with statistics
- 🎯 **Responsive Design** - Works on all devices
- ⚡ **Animated Backgrounds** - Beautiful gradient animations
- 🔒 **Form Validation** - Client-side and server-side validation

## 🏗️ Architecture

```
┌─────────────────┐
│   Web Browser   │
│ (Glassmorphism) │
└────────┬────────┘
         │ HTTP
         ▼
┌─────────────────┐
│  Flask App      │
│  (Python 3.11)  │
└────────┬────────┘
         │ PyMySQL
         ▼
┌─────────────────┐
│  MySQL 8.0      │
│  (Database)     │
└─────────────────┘
```

## 📁 Project Structure

```
student-app/
│
├─ app/
│   ├─ __init__.py
│   ├─ app.py                    # Main Flask application
│   ├─ config.py                 # Configuration
│   ├─ requirements.txt          # Python dependencies
│   │
│   ├─ models/
│   │   └─ student_model.py      # Database CRUD operations
│   │
│   ├─ routes/
│   │   └─ student_routes.py     # API routes
│   │
│   ├─ templates/                # HTML templates
│   │   ├─ base.html
│   │   ├─ student_list.html
│   │   ├─ add_student.html
│   │   ├─ edit_student.html
│   │   └─ view_student.html
│   │
│   ├─ static/                   # Static assets
│   │   ├─ css/
│   │   │   └─ style.css         # Glassmorphism styles
│   │   └─ js/
│   │       └─ student.js        # Client-side logic
│   │
│   └─ mysql-init/
│       └─ init.sql              # Database initialization
│
├─ docker/
│   └─ Dockerfile
│
├─ docker-compose.yml            # Local development setup
│
└─ student-app-k8/               # Kubernetes manifests
    ├─ namespaces/
    ├─ flask/
    ├─ mysql/
    ├─ pv-pvc/
    └─ secrets/
```

# 🎓 Student Management System

A modern, beautiful student management system with **Deep Purple Glassmorphism UI** and table layout. Built with Flask, MySQL, Docker, and Kubernetes.

![Python](https://img.shields.io/badge/Python-3.11-blue)
![Flask](https://img.shields.io/badge/Flask-3.0-green)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Ready-purple)

## 🎨 UI Preview

**Open `DEMO-UI.html` in your browser to see the beautiful glassmorphism UI!**

Features:
- ✨ Deep purple glassmorphism design
- 📊 Clean table layout (row and column based)
- 🔵 Cyan View buttons
- 🟣 Purple Update buttons  
- 🔴 Red Delete buttons
- 💎 Animated background with floating orbs
- ⭐ Twinkling stars effect
- 📱 Fully responsive

## 📥 How to Download

1. Click on the folder icon above to see all project files
2. Right-click on the `student-app` folder
3. Select "Download" or use your file manager to save the entire folder
4. Extract the ZIP file to your desired location

## 🚀 Quick Start

### Option 1: View UI Demo (No Installation Required)

1. Download the project
2. Open `DEMO-UI.html` in your web browser
3. See the beautiful glassmorphism table UI!

### Option 2: Docker Compose (Recommended for Development)

```bash
# Clone the repository
git clone <repository-url>
cd student-app

# Start the application
docker-compose up -d

# Access the application
open http://localhost:5000

# View logs
docker-compose logs -f

# Stop the application
docker-compose down
```

### Option 2: Local Development

```bash
# Install dependencies
cd app
pip install -r requirements.txt

# Set up MySQL database
mysql -u root -p < mysql-init/init.sql

# Configure environment variables
export MYSQL_HOST=localhost
export MYSQL_USER=root
export MYSQL_PASSWORD=your_password
export MYSQL_DB=student_db

# Run the application
python app.py

# Access at http://localhost:5000
```

### Option 3: Kubernetes Deployment

See [student-app-k8/README.md](student-app-k8/README.md) for Kubernetes deployment instructions.

## 🎨 UI Features

### Glassmorphism Design
- Translucent frosted glass effect
- Beautiful backdrop blur
- Layered transparency
- Subtle shadows and borders

### Purple Color Palette
- **Primary**: `#8B5CF6` (Vibrant Purple)
- **Secondary**: `#C084FC` (Light Purple)
- **Accent**: `#E9D5FF` (Pale Purple)
- All buttons feature purple gradients

### Animated Elements
- Floating gradient orbs
- Twinkling stars background
- Smooth transitions and hover effects
- Card tilt on mouse movement
- Pulsing animations

### Button Colors
- **Add/Primary**: Purple gradient (`#8B5CF6` → `#6D28D9`)
- **View**: Light purple (`#A78BFA` → `#8B5CF6`)
- **Update**: Secondary purple (`#C084FC` → `#A78BFA`)
- **Delete**: Pink-purple (`#EC4899` → `#BE185D`)

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List all students |
| GET | `/add` | Show add student form |
| POST | `/add` | Create new student |
| GET | `/view/<id>` | View student details |
| GET | `/edit/<id>` | Show edit student form |
| POST | `/edit/<id>` | Update student |
| POST | `/delete/<id>` | Delete student |
| GET | `/api/students` | Get students as JSON |

## 🗄️ Database Schema

```sql
students
├─ id (INT, PRIMARY KEY, AUTO_INCREMENT)
├─ name (VARCHAR(100), NOT NULL)
├─ email (VARCHAR(100), UNIQUE, NOT NULL)
├─ age (INT, NOT NULL)
├─ course (VARCHAR(100), NOT NULL)
├─ enrollment_date (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)
└─ updated_at (TIMESTAMP, ON UPDATE CURRENT_TIMESTAMP)
```

## 🛠️ Technologies Used

### Backend
- **Flask 3.0** - Web framework
- **PyMySQL** - MySQL connector
- **Python 3.11** - Programming language

### Frontend
- **HTML5** - Structure
- **CSS3** - Glassmorphism styling
- **JavaScript** - Interactivity
- **Poppins & Playfair Display** - Typography

### Database
- **MySQL 8.0** - Relational database

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Kubernetes** - Container orchestration

## 📸 Screenshots

The application features:
- Beautiful glassmorphism cards with purple gradients
- Animated background with floating orbs
- Responsive grid layout for student cards
- Elegant forms with glass input fields
- Purple-themed action buttons (Add, View, Update, Delete)
- Smooth animations and transitions

## 🔧 Configuration

### Environment Variables

```bash
MYSQL_HOST=localhost          # MySQL host
MYSQL_USER=root              # MySQL user
MYSQL_PASSWORD=password      # MySQL password
MYSQL_DB=student_db          # Database name
MYSQL_PORT=3306              # MySQL port
FLASK_DEBUG=True             # Debug mode
SECRET_KEY=your-secret-key   # Flask secret key
```

### Docker Compose Variables

Edit `docker-compose.yml` to change:
- MySQL root password
- Database credentials
- Port mappings

## 🧪 Testing

```bash
# Run the application locally
python app/app.py

# Test database connection
python -c "from app.models.student_model import StudentModel; print(StudentModel.get_all_students())"

# Test API endpoints
curl http://localhost:5000/api/students
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

Built with 💜 using Glassmorphism design principles

## 🙏 Acknowledgments

- Design inspired by modern glassmorphism trends
- Purple color scheme for aesthetic appeal
- Animations for enhanced user experience

---

**Enjoy managing students with style!** ✨🎓
